// Original GStreamer C++17 streaming exercises. Synthetic/software paths only.
#include <gst/gst.h>
#include <gst/app/gstappsrc.h>
#include <gst/app/gstappsink.h>
#include <atomic>
#include <gst/video/video.h>
#include <gst/allocators/gstdmabuf.h>
#include <algorithm>
#include <cstring>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
static void check(const char* name,bool ok){if(!ok)throw std::runtime_error(name);std::cout<<"PASS "<<name<<'\n';}
struct Pipeline {
 GstElement* p=nullptr; GstBus* bus=nullptr;
 explicit Pipeline(const char* text){GError* err=nullptr;p=gst_parse_launch(text,&err);if(err){std::string s=err->message;g_error_free(err);if(p)gst_object_unref(p);p=nullptr;throw std::runtime_error(s);}if(!p)throw std::runtime_error("null pipeline");bus=gst_element_get_bus(p);}
 ~Pipeline(){if(p)gst_element_set_state(p,GST_STATE_NULL);if(bus)gst_object_unref(bus);if(p)gst_object_unref(p);}
 Pipeline(const Pipeline&)=delete;Pipeline& operator=(const Pipeline&)=delete;
 void state(GstState target){if(gst_element_set_state(p,target)==GST_STATE_CHANGE_FAILURE)throw std::runtime_error("state request failed");GstState actual,pending;auto result=gst_element_get_state(p,&actual,&pending,2*GST_SECOND);if(result==GST_STATE_CHANGE_FAILURE||result==GST_STATE_CHANGE_ASYNC||actual!=target)throw std::runtime_error("state did not settle");}
 GstMessage* terminal(){auto* m=gst_bus_timed_pop_filtered(bus,3*GST_SECOND,static_cast<GstMessageType>(GST_MESSAGE_EOS|GST_MESSAGE_ERROR));if(!m)throw std::runtime_error("terminal timeout");return m;}
};
static void count_handoff(GstElement*,GstBuffer*,GstPad*,gpointer data){++*static_cast<std::atomic<int>*>(data);}
static GstPadProbeReturn drop_odd(GstPad*,GstPadProbeInfo* info,gpointer){GstBuffer* b=GST_PAD_PROBE_INFO_BUFFER(info);return b&&GST_BUFFER_OFFSET(b)%2?GST_PAD_PROBE_DROP:GST_PAD_PROBE_OK;}
static void queue_experiment(int leak){
 std::atomic<int> slow{0},fast{0};std::string text="videotestsrc num-buffers=40 ! video/x-raw,width=16,height=16 ! tee name=t t. ! queue max-size-buffers=2 max-size-bytes=0 max-size-time=0 leaky="+std::to_string(leak)+" ! identity sleep-time=10000 ! fakesink name=slow sync=false signal-handoffs=true t. ! queue ! fakesink name=fast sync=false signal-handoffs=true";
 Pipeline p(text.c_str());GstElement* s=gst_bin_get_by_name(GST_BIN(p.p),"slow"),*f=gst_bin_get_by_name(GST_BIN(p.p),"fast");auto a=g_signal_connect(s,"handoff",G_CALLBACK(count_handoff),&slow),b=g_signal_connect(f,"handoff",G_CALLBACK(count_handoff),&fast);
 gst_element_set_state(p.p,GST_STATE_PLAYING);GstMessage* m=p.terminal();check(leak?"leaky branch reaches EOS":"blocking branch reaches EOS",GST_MESSAGE_TYPE(m)==GST_MESSAGE_EOS);gst_message_unref(m);p.state(GST_STATE_NULL);g_signal_handler_disconnect(s,a);g_signal_handler_disconnect(f,b);gst_object_unref(s);gst_object_unref(f);
 check(leak?"leaky case fast branch retains all40":"blocking case fast branch retains all40",fast==40);
 check(leak?"downstream leaking drops old waiting frames":"non-leaky slow branch preserves all40",leak?(slow>0&&slow<40):slow==40);
 std::cout<<"OBS queue leak="<<leak<<" slow="<<slow<<" fast="<<fast<<'\n';
}
static void probes(){std::atomic<int> count{0};Pipeline p("videotestsrc num-buffers=8 ! identity name=filter ! fakesink name=out sync=false signal-handoffs=true");auto* f=gst_bin_get_by_name(GST_BIN(p.p),"filter");auto* sink=gst_bin_get_by_name(GST_BIN(p.p),"out");auto* pad=gst_element_get_static_pad(f,"src");auto probe=gst_pad_add_probe(pad,GST_PAD_PROBE_TYPE_BUFFER,drop_odd,nullptr,nullptr);auto sig=g_signal_connect(sink,"handoff",G_CALLBACK(count_handoff),&count);
 gst_element_set_state(p.p,GST_STATE_PLAYING);auto* m=p.terminal();check("pad probe drops exactly odd frame offsets",GST_MESSAGE_TYPE(m)==GST_MESSAGE_EOS&&count==4);gst_message_unref(m);p.state(GST_STATE_NULL);gst_pad_remove_probe(pad,probe);g_signal_handler_disconnect(sink,sig);gst_object_unref(pad);gst_object_unref(f);gst_object_unref(sink);}
struct Wrapped {guint8* data;std::atomic<int>* released;};
static void release_wrapped(gpointer p){auto* w=static_cast<Wrapped*>(p);g_free(w->data);++*w->released;delete w;}
static void bridge(bool plugin){
 std::atomic<int> released{0};std::string text="appsrc name=in format=time block=true max-buffers=2 caps=\"video/x-raw,format=GRAY8,width=3,height=2,framerate=30/1\" ! ";if(plugin)text+="fieldworkbias bias=20 ! ";text+="appsink name=out sync=false max-buffers=2 enable-last-sample=false";
 Pipeline p(text.c_str());auto* in=gst_bin_get_by_name(GST_BIN(p.p),"in");auto* out=gst_bin_get_by_name(GST_BIN(p.p),"out");auto* raw=static_cast<guint8*>(g_malloc(8));const guint8 initial[8]={10,250,30,7,40,50,60,9};std::memcpy(raw,initial,8);
 GstBuffer* b=gst_buffer_new_wrapped_full(static_cast<GstMemoryFlags>(0),raw,8,0,8,new Wrapped{raw,&released},release_wrapped);gsize offsets[GST_VIDEO_MAX_PLANES]={0};gint strides[GST_VIDEO_MAX_PLANES]={4};gst_buffer_add_video_meta_full(b,GST_VIDEO_FRAME_FLAG_NONE,GST_VIDEO_FORMAT_GRAY8,3,2,1,offsets,strides);GST_BUFFER_PTS(b)=7*GST_SECOND;GST_BUFFER_DURATION(b)=GST_SECOND/30;
 gst_element_set_state(p.p,GST_STATE_PLAYING);check(plugin?"plugin input enqueued":"wrapped application frame enqueued",gst_app_src_push_buffer(GST_APP_SRC(in),b)==GST_FLOW_OK);gst_app_src_end_of_stream(GST_APP_SRC(in));auto* sample=gst_app_sink_try_pull_sample(GST_APP_SINK(out),2*GST_SECOND);check(plugin?"plugin sample pulled":"application sample pulled",sample!=nullptr);
 auto* buffer=gst_sample_get_buffer(sample);GstVideoInfo info;gst_video_info_from_caps(&info,gst_sample_get_caps(sample));GstVideoFrame frame;check(plugin?"plugin output video map":"bridge output video map",gst_video_frame_map(&frame,&info,buffer,GST_MAP_READ));auto* data=static_cast<guint8*>(GST_VIDEO_FRAME_PLANE_DATA(&frame,0));auto stride=GST_VIDEO_FRAME_PLANE_STRIDE(&frame,0);
 check(plugin?"plugin respects stride saturation and padding":"bridge preserves padded pixel rows",stride==4&&data[0]==(plugin?30:10)&&data[1]==(plugin?255:250)&&data[2]==(plugin?50:30)&&data[3]==7&&data[4]==(plugin?60:40)&&data[6]==(plugin?80:60)&&data[7]==9);
 check(plugin?"plugin preserves input PTS":"bridge preserves input PTS",GST_BUFFER_PTS(buffer)==7*GST_SECOND&&GST_BUFFER_DURATION(buffer)==GST_SECOND/30);
 if(!plugin){check("actual sample is not DMA-BUF memory",!gst_is_dmabuf_memory(gst_buffer_peek_memory(buffer,0)));std::cout<<"OBS sample_memory system allocator; not DMA-BUF\n";}
 gst_video_frame_unmap(&frame);auto* m=p.terminal();check(plugin?"plugin path EOS":"bridge path EOS",GST_MESSAGE_TYPE(m)==GST_MESSAGE_EOS);gst_message_unref(m);
 gst_debug_bin_to_dot_file(GST_BIN(p.p),GST_DEBUG_GRAPH_SHOW_ALL,plugin?"fieldwork-plugin":"fieldwork-bridge");p.state(GST_STATE_NULL);gst_object_unref(in);gst_object_unref(out);
 if(!plugin)check("retained sample keeps wrapped storage alive",released==0);
 gst_sample_unref(sample);check(plugin?"plugin input wrapper eventually released":"last sample release invokes destroy callback",released==1);
}
struct Packets {std::vector<GstBuffer*> buffers;GstCaps* caps=nullptr;~Packets(){for(auto* b:buffers)gst_buffer_unref(b);if(caps)gst_caps_unref(caps);}};
static void make_packets(Packets& packets){Pipeline p("videotestsrc num-buffers=8 pattern=black ! video/x-raw,format=I420,width=32,height=32,framerate=30/1 ! vp8enc deadline=1 keyframe-max-dist=1 ! rtpvp8pay pt=96 mtu=1200 ! appsink name=out sync=false enable-last-sample=false");auto* out=gst_bin_get_by_name(GST_BIN(p.p),"out");gst_element_set_state(p.p,GST_STATE_PLAYING);
 for(;;){auto* s=gst_app_sink_try_pull_sample(GST_APP_SINK(out),GST_SECOND);if(!s){if(gst_app_sink_is_eos(GST_APP_SINK(out)))break;throw std::runtime_error("RTP capture timeout");}if(!packets.caps)packets.caps=gst_caps_ref(gst_sample_get_caps(s));packets.buffers.push_back(gst_buffer_copy_deep(gst_sample_get_buffer(s)));gst_sample_unref(s);}
 auto* m=p.terminal();check("software VP8 payloader reaches EOS",GST_MESSAGE_TYPE(m)==GST_MESSAGE_EOS);gst_message_unref(m);check("small all-keyframe fixture has eight RTP packets",packets.buffers.size()==8);gchar* text=gst_caps_to_string(packets.caps);std::cout<<"OBS rtp_caps "<<text<<'\n';g_free(text);gst_object_unref(out);
}
static void replay(Packets& packets,bool fault){Pipeline p("appsrc name=in format=time is-live=true do-timestamp=true ! rtpjitterbuffer name=jitter latency=100 do-lost=true ! rtpvp8depay ! vp8dec ! appsink name=out sync=false enable-last-sample=false");auto* in=gst_bin_get_by_name(GST_BIN(p.p),"in");auto* out=gst_bin_get_by_name(GST_BIN(p.p),"out");auto* jitter=gst_bin_get_by_name(GST_BIN(p.p),"jitter");gst_app_src_set_caps(GST_APP_SRC(in),packets.caps);gst_element_set_state(p.p,GST_STATE_PLAYING);
 std::vector<int> order=fault?std::vector<int>{0,2,1,4,5,6,7}:std::vector<int>{0,1,2,3,4,5,6,7};for(int i:order){auto* b=gst_buffer_copy_deep(packets.buffers[i]);GST_BUFFER_PTS(b)=GST_CLOCK_TIME_NONE;GST_BUFFER_DTS(b)=GST_CLOCK_TIME_NONE;if(gst_app_src_push_buffer(GST_APP_SRC(in),b)!=GST_FLOW_OK)throw std::runtime_error("RTP push failure");g_usleep(i%2?3000:1000);}gst_app_src_end_of_stream(GST_APP_SRC(in));int frames=0;
 for(;;){auto* sample=gst_app_sink_try_pull_sample(GST_APP_SINK(out),2*GST_SECOND);if(!sample){if(gst_app_sink_is_eos(GST_APP_SINK(out)))break;throw std::runtime_error("RTP decode timeout");}++frames;gst_sample_unref(sample);}
 auto* m=p.terminal();check(fault?"impaired RTP replay reaches EOS":"baseline RTP replay reaches EOS",GST_MESSAGE_TYPE(m)==GST_MESSAGE_EOS);gst_message_unref(m);
 check(fault?"one dropped keyframe packet yields seven frames":"baseline RTP decodes eight frames",frames==(fault?7:8));
 GstStructure* stats=nullptr;g_object_get(jitter,"stats",&stats,nullptr);guint64 lost=0;gst_structure_get_uint64(stats,"num-lost",&lost);check(fault?"jitter stats record one missing packet":"baseline jitter stats show no loss",lost==guint64(fault?1:0));gchar* text=gst_structure_to_string(stats);std::cout<<"OBS rtp fault="<<fault<<" decoded="<<frames<<" "<<text<<'\n';g_free(text);gst_structure_free(stats);gst_object_unref(jitter);gst_object_unref(in);gst_object_unref(out);
}
static void plugin_contracts(){
 auto* effect=gst_element_factory_make("fieldworkbias",nullptr);auto* pad=gst_element_get_static_pad(effect,"sink");auto* bad=gst_caps_from_string("video/x-raw,format=RGB,width=3,height=2,framerate=30/1");check("plugin rejects unsupported RGB caps",!gst_pad_query_accept_caps(pad,bad));gst_caps_unref(bad);gst_object_unref(pad);
 g_object_set(effect,"bias",255,nullptr);gint bias=0;g_object_get(effect,"bias",&bias,nullptr);check("plugin property roundtrip at upper bound",bias==255);gst_object_unref(effect);
 Pipeline p("appsrc name=in format=time caps=\"video/x-raw,format=GRAY8,width=3,height=2,framerate=30/1\" ! fieldworkbias ! fakesink sync=false");auto* in=gst_bin_get_by_name(GST_BIN(p.p),"in");gst_element_set_state(p.p,GST_STATE_PLAYING);auto* buffer=gst_buffer_new_allocate(nullptr,2,nullptr);gst_app_src_push_buffer(GST_APP_SRC(in),buffer);gst_app_src_end_of_stream(GST_APP_SRC(in));auto* m=p.terminal();check("undersized plugin frame posts an error",GST_MESSAGE_TYPE(m)==GST_MESSAGE_ERROR);GError* e=nullptr;gchar* debug=nullptr;gst_message_parse_error(m,&e,&debug);std::cout<<"OBS expected_plugin_error "<<(e?e->message:"")<<'\n';g_clear_error(&e);g_free(debug);gst_message_unref(m);gst_object_unref(in);
}
int main(int argc,char** argv){std::cout.setf(std::ios::unitbuf);gst_init(&argc,&argv);if(argc!=2){std::cerr<<"Usage: stream_lab /absolute/path/libgstfieldworkbias.so\n";return 2;}gchar* version=gst_version_string();std::cout<<"OBS runtime "<<version<<'\n';g_free(version);try{
 GError* error=nullptr;auto* plugin=gst_plugin_load_file(argv[1],&error);if(!plugin){std::string message=error?error->message:"plugin load failed";g_clear_error(&error);throw std::runtime_error(message);}check("custom shared plugin loaded",true);gst_object_unref(plugin);
 for(const char* name:{"nvvidconv","nvv4l2decoder","v4l2src"}){auto* factory=gst_element_factory_find(name);std::cout<<"OBS factory "<<name<<" available="<<(factory!=nullptr)<<'\n';if(factory)gst_object_unref(factory);}
 queue_experiment(0);queue_experiment(2);probes();bridge(false);bridge(true);plugin_contracts();{Packets packets;make_packets(packets);replay(packets,false);replay(packets,true);}std::cout<<"DONE native streaming contracts\n";
 }catch(const std::exception& e){std::cerr<<"FAIL "<<e.what()<<'\n';gst_deinit();return 1;}gst_deinit();return 0;}
