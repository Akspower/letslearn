// Original GStreamer C++17 exercises. Synthetic system-memory media only.
#include <gst/gst.h>
#include <gst/app/gstappsrc.h>
#include <gst/app/gstappsink.h>
#include <atomic>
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
static void finalized(gpointer data,GObject*){*static_cast<bool*>(data)=true;}
struct LinkState {GstElement* sink;std::atomic<bool> linked{false};};
static void pad_added(GstElement*,GstPad* pad,gpointer ptr){auto* s=static_cast<LinkState*>(ptr);GstCaps* caps=gst_pad_get_current_caps(pad);if(!caps)caps=gst_pad_query_caps(pad,nullptr);bool video=caps&&gst_caps_get_size(caps)&&g_str_has_prefix(gst_structure_get_name(gst_caps_get_structure(caps,0)),"video/x-raw");if(video){GstPad* sink=gst_element_get_static_pad(s->sink,"sink");if(!gst_pad_is_linked(sink))s->linked.store(gst_pad_link(pad,sink)==GST_PAD_LINK_OK);gst_object_unref(sink);}if(caps)gst_caps_unref(caps);}
static void objects(){
 bool child_destroyed=false;
 {
  Pipeline p("videotestsrc name=source num-buffers=3 ! fakesink sync=false");
  GstElement* source=gst_bin_get_by_name(GST_BIN(p.p),"source");check("get-by-name returns source",source!=nullptr);
  g_object_weak_ref(G_OBJECT(source),finalized,&child_destroyed);
  GstObject* parent=gst_object_get_parent(GST_OBJECT(source));check("bin parent is pipeline",parent==GST_OBJECT(p.p));gst_object_unref(parent);
  GstPad* pad=gst_element_get_static_pad(source,"src");check("static source pad is linked",pad&&gst_pad_is_linked(pad));gst_object_unref(pad);
  gst_object_unref(source);check("child survives lookup reference release",!child_destroyed);
  p.state(GST_STATE_PLAYING);GstMessage* m=p.terminal();check("constructed pipeline reaches EOS",GST_MESSAGE_TYPE(m)==GST_MESSAGE_EOS);gst_message_unref(m);
 }
 check("child finalized after parent shutdown",child_destroyed);
 GstElement* tee=gst_element_factory_make("tee",nullptr);check("tee factory exists",tee!=nullptr);
 GstPad* requested=gst_element_request_pad_simple(tee,"src_%u");check("request pad created",requested!=nullptr);
 gst_element_release_request_pad(tee,requested);GstObject* parent=gst_object_get_parent(GST_OBJECT(requested));check("released request pad detached",parent==nullptr);if(parent)gst_object_unref(parent);gst_object_unref(requested);gst_object_unref(tee);
 {
  Pipeline p("videotestsrc num-buffers=3 ! video/x-raw,format=RGB,width=8,height=4 ! decodebin name=decoder");
  GstElement* sink=gst_element_factory_make("fakesink",nullptr);g_object_set(sink,"sync",FALSE,nullptr);gst_bin_add(GST_BIN(p.p),sink);LinkState state{sink};
  GstElement* dec=gst_bin_get_by_name(GST_BIN(p.p),"decoder");gulong signal=g_signal_connect(dec,"pad-added",G_CALLBACK(pad_added),&state);
  p.state(GST_STATE_PLAYING);GstMessage* m=p.terminal();check("sometimes pad callback links raw video",state.linked.load()&&GST_MESSAGE_TYPE(m)==GST_MESSAGE_EOS);gst_message_unref(m);
  p.state(GST_STATE_NULL);g_signal_handler_disconnect(dec,signal);gst_object_unref(dec);
 }
}
static void caps_and_samples(){
 GstCaps* a=gst_caps_from_string("video/x-raw,format=RGBA,width=8,height=4,framerate=30/1");GstCaps* b=gst_caps_from_string("video/x-raw,format=GRAY8,width=8,height=4,framerate=30/1");
 check("incompatible raw formats have empty intersection",!gst_caps_can_intersect(a,b));
 GstCaps* dmabuf=gst_caps_copy(a);gst_caps_set_features(dmabuf,0,gst_caps_features_new("memory:DMABuf",nullptr));check("memory features are part of compatibility",!gst_caps_can_intersect(a,dmabuf));gst_caps_unref(dmabuf);gst_caps_unref(a);gst_caps_unref(b);
 {
  Pipeline p("videotestsrc num-buffers=3 pattern=black ! video/x-raw,format=RGBA,width=8,height=4,framerate=30/1 ! videoconvert ! video/x-raw,format=GRAY8 ! appsink name=out sync=false");
  GstElement* out=gst_bin_get_by_name(GST_BIN(p.p),"out");p.state(GST_STATE_PLAYING);guint64 previous=GST_CLOCK_TIME_NONE;int frames=0;
  for(int i=0;i<3;++i){GstSample* sample=gst_app_sink_try_pull_sample(GST_APP_SINK(out),2*GST_SECOND);if(!sample)throw std::runtime_error("sample timeout");GstBuffer* buffer=gst_sample_get_buffer(sample);GstCaps* caps=gst_sample_get_caps(sample);const GstStructure* st=gst_caps_get_structure(caps,0);
   check(("negotiated GRAY8 sample "+std::to_string(i)).c_str(),g_strcmp0(gst_structure_get_string(st,"format"),"GRAY8")==0);
   if(i==0){gchar* text=gst_caps_to_string(caps);std::cout<<"OBS negotiated_caps "<<text<<'\n';g_free(text);GstMapInfo map=GST_MAP_INFO_INIT;check("map converted system-memory frame",gst_buffer_map(buffer,&map,GST_MAP_READ));check("converted frame shape and black pixels",map.size==32&&map.data[0]<=16&&map.data[0]==map.data[31]);gst_buffer_unmap(buffer,&map);}
   check(("valid synthetic PTS and duration "+std::to_string(i)).c_str(),GST_BUFFER_PTS_IS_VALID(buffer)&&GST_BUFFER_DURATION_IS_VALID(buffer)&&GST_BUFFER_DURATION(buffer)>0);
   if(previous!=GST_CLOCK_TIME_NONE)check(("monotonic synthetic timestamp "+std::to_string(i)).c_str(),GST_BUFFER_PTS(buffer)>previous);
   previous=GST_BUFFER_PTS(buffer);++frames;gst_sample_unref(sample);
  }
  GstMessage* m=p.terminal();check("three converted samples then EOS",frames==3&&GST_MESSAGE_TYPE(m)==GST_MESSAGE_EOS);gst_message_unref(m);gst_object_unref(out);
 }
 {
  Pipeline p("appsrc name=input format=time caps=\"video/x-raw,format=RGBA,width=4,height=2,framerate=30/1\" ! capsfilter caps=\"video/x-raw,format=GRAY8,width=4,height=2,framerate=30/1\" ! fakesink sync=false");
  GstElement* in=gst_bin_get_by_name(GST_BIN(p.p),"input");check("fault pipeline accepts state request",gst_element_set_state(p.p,GST_STATE_PLAYING)!=GST_STATE_CHANGE_FAILURE);
  GstBuffer* buffer=gst_buffer_new_allocate(nullptr,32,nullptr);GST_BUFFER_PTS(buffer)=0;GST_BUFFER_DURATION(buffer)=GST_SECOND/30;
  auto flow=gst_app_src_push_buffer(GST_APP_SRC(in),buffer);std::cout<<"OBS push_before_async_error "<<gst_flow_get_name(flow)<<'\n';gst_app_src_end_of_stream(GST_APP_SRC(in));
  GstMessage* m=p.terminal();check("runtime caps mismatch posts ERROR",GST_MESSAGE_TYPE(m)==GST_MESSAGE_ERROR);
  GError* err=nullptr;gchar* debug=nullptr;gst_message_parse_error(m,&err,&debug);std::string detail=(err?err->message:"")+std::string(" | ")+(debug?debug:"");std::cout<<"OBS negotiation_error "<<detail<<'\n';check("actual not-negotiated diagnostic",detail.find("not-negotiated")!=std::string::npos);g_clear_error(&err);g_free(debug);gst_message_unref(m);gst_object_unref(in);
 }
}
struct LoopState{GMainLoop* loop;bool eos=false,error=false,timeout=false;};
static gboolean bus_watch(GstBus*,GstMessage* m,gpointer data){auto* s=static_cast<LoopState*>(data);if(GST_MESSAGE_TYPE(m)==GST_MESSAGE_EOS){s->eos=true;g_main_loop_quit(s->loop);}if(GST_MESSAGE_TYPE(m)==GST_MESSAGE_ERROR){s->error=true;g_main_loop_quit(s->loop);}return G_SOURCE_CONTINUE;}
static gboolean watchdog(gpointer data){auto* s=static_cast<LoopState*>(data);s->timeout=true;g_main_loop_quit(s->loop);return G_SOURCE_REMOVE;}
static void states(){
 {
  Pipeline p("videotestsrc num-buffers=60 ! video/x-raw,width=8,height=4,framerate=30/1 ! fakesink sync=true");
  p.state(GST_STATE_PAUSED);check("non-live preroll reaches PAUSED",true);
  p.state(GST_STATE_PLAYING);p.state(GST_STATE_PAUSED);p.state(GST_STATE_PLAYING);check("pause and resume settle",true);
  GstMessage* m=p.terminal();check("resumed stream reaches EOS",GST_MESSAGE_TYPE(m)==GST_MESSAGE_EOS);gst_message_unref(m);p.state(GST_STATE_NULL);check("explicit NULL cleanup",true);
 }
 {
  Pipeline p("videotestsrc is-live=true num-buffers=3 ! video/x-raw,width=8,height=4,framerate=30/1 ! fakesink sync=true");
  auto ret=gst_element_set_state(p.p,GST_STATE_PAUSED);check("live source returns NO_PREROLL",ret==GST_STATE_CHANGE_NO_PREROLL);
  p.state(GST_STATE_PLAYING);GstQuery* query=gst_query_new_latency();check("live pipeline answers latency query",gst_element_query(p.p,query));gboolean live;GstClockTime minimum,maximum;gst_query_parse_latency(query,&live,&minimum,&maximum);check("latency query marks live",live==TRUE);std::cout<<"OBS latency_query min_ns="<<minimum<<" max_ns="<<maximum<<'\n';gst_query_unref(query);
  GstClock* clock=gst_element_get_clock(p.p);auto now=gst_clock_get_time(clock),base=gst_element_get_base_time(p.p);check("pipeline clock and base yield running time",now>=base);std::cout<<"OBS running_time_ns "<<now-base<<'\n';gst_object_unref(clock);
  GstMessage* m=p.terminal();check("live synthetic pipeline EOS",GST_MESSAGE_TYPE(m)==GST_MESSAGE_EOS);gst_message_unref(m);
 }
 {
  Pipeline p("videotestsrc num-buffers=3 ! fakesink sync=false");GMainLoop* loop=g_main_loop_new(nullptr,FALSE);LoopState s{loop};guint watch=gst_bus_add_watch(p.bus,bus_watch,&s),timer=g_timeout_add_seconds(3,watchdog,&s);
  gst_element_set_state(p.p,GST_STATE_PLAYING);g_main_loop_run(loop);check("main-loop bus watch handles EOS",s.eos&&!s.error&&!s.timeout);g_source_remove(watch);if(!s.timeout)g_source_remove(timer);p.state(GST_STATE_NULL);g_main_loop_unref(loop);
 }
}
static void buffers(){
 GstBuffer* original=gst_buffer_new_allocate(nullptr,4,nullptr);const guint8 initial[4]={10,20,30,40};gst_buffer_fill(original,0,initial,4);
 GstBuffer* edited=gst_buffer_ref(original);check("retained buffer not metadata writable",!gst_buffer_is_writable(edited));
 edited=gst_buffer_make_writable(edited);check("make_writable returns distinct wrapper",edited!=original&&gst_buffer_is_writable(edited));
 GstMapInfo map=GST_MAP_INFO_INIT;check("writable map succeeds",gst_buffer_map(edited,&map,GST_MAP_WRITE));map.data[0]=99;gst_buffer_unmap(edited,&map);
 guint8 old_data[4],new_data[4];gst_buffer_extract(original,0,old_data,4);gst_buffer_extract(edited,0,new_data,4);check("mapped write preserves original shared data",old_data[0]==10&&new_data[0]==99&&old_data[3]==40&&new_data[3]==40);
 GstCaps* reference=gst_caps_from_string("timestamp/x-fieldwork-camera,clock-id=(string)synthetic");auto* meta=gst_buffer_add_reference_timestamp_meta(edited,reference,123456,1000);check("reference timestamp meta attached",meta&&meta->timestamp==123456);check("reference timestamp meta lookup",gst_buffer_get_reference_timestamp_meta(edited,reference)==meta);gst_caps_unref(reference);gst_buffer_unref(edited);gst_buffer_unref(original);
 GstCaps* caps=gst_caps_from_string("video/x-raw,format=GRAY8,width=8,height=4,framerate=30/1");GstBufferPool* pool=gst_buffer_pool_new();GstStructure* config=gst_buffer_pool_get_config(pool);gst_buffer_pool_config_set_params(config,caps,32,2,2);check("pool config accepted",gst_buffer_pool_set_config(pool,config));check("pool activated",gst_buffer_pool_set_active(pool,TRUE));
 GstBuffer *one=nullptr,*two=nullptr,*third=nullptr;check("pool first acquisition",gst_buffer_pool_acquire_buffer(pool,&one,nullptr)==GST_FLOW_OK);check("pool second acquisition",gst_buffer_pool_acquire_buffer(pool,&two,nullptr)==GST_FLOW_OK);
 GstBufferPoolAcquireParams params{};params.flags=GST_BUFFER_POOL_ACQUIRE_FLAG_DONTWAIT;check("finite pool reports no free buffer",gst_buffer_pool_acquire_buffer(pool,&third,&params)==GST_FLOW_EOS&&third==nullptr);
 gst_buffer_unref(one);check("pool acquisition after last-reference release",gst_buffer_pool_acquire_buffer(pool,&third,&params)==GST_FLOW_OK);check("reacquired buffer has configured size",gst_buffer_get_size(third)==32);gst_buffer_unref(two);gst_buffer_unref(third);
 GstQuery* query=gst_query_new_allocation(caps,TRUE);gst_query_add_allocation_pool(query,pool,32,2,2);GstBufferPool* proposal=nullptr;guint size,min,max;gst_query_parse_nth_allocation_pool(query,0,&proposal,&size,&min,&max);check("allocation query proposal roundtrip",proposal==pool&&size==32&&min==2&&max==2);if(proposal)gst_object_unref(proposal);gst_query_unref(query);
 check("pool deactivated after releases",gst_buffer_pool_set_active(pool,FALSE));gst_object_unref(pool);gst_caps_unref(caps);
}
static void timing(){
 GstSegment seg;gst_segment_init(&seg,GST_FORMAT_TIME);seg.start=5*GST_SECOND;seg.base=2*GST_SECOND;seg.stop=6*GST_SECOND;
 auto rt=gst_segment_to_running_time(&seg,GST_FORMAT_TIME,5*GST_SECOND+100*GST_MSECOND);check("segment maps media PTS to running time",rt==2*GST_SECOND+100*GST_MSECOND);
 check("timestamp before segment rejected",gst_segment_to_running_time(&seg,GST_FORMAT_TIME,4*GST_SECOND)==GST_CLOCK_TIME_NONE);
 seg.rate=2.0;check("rate2 changes running-time interval",gst_segment_to_running_time(&seg,GST_FORMAT_TIME,5*GST_SECOND+100*GST_MSECOND)==2*GST_SECOND+50*GST_MSECOND);
 GstEvent* event=gst_event_new_qos(GST_QOS_TYPE_UNDERFLOW,1.2,30*GST_MSECOND,rt);GstQOSType type;gdouble proportion;GstClockTimeDiff diff;GstClockTime timestamp;gst_event_parse_qos(event,&type,&proportion,&diff,&timestamp);check("QoS event timing fields roundtrip",type==GST_QOS_TYPE_UNDERFLOW&&diff==30*GST_MSECOND&&timestamp==rt&&proportion==1.2);gst_event_unref(event);
 // This constructed event is not evidence a physical sink dropped a frame.
}
int main(int argc,char** argv){gst_init(&argc,&argv);gchar* version=gst_version_string();std::cout<<"OBS runtime "<<version<<'\n';g_free(version);try{objects();caps_and_samples();states();buffers();timing();std::cout<<"DONE native GStreamer contracts\n";}catch(const std::exception& e){std::cerr<<"FAIL "<<e.what()<<'\n';return 1;}return 0;}
