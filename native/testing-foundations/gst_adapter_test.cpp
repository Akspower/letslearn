#include "contracts.hpp"
#include <gst/gst.h>
#include <gst/app/gstappsink.h>
#include <gst/video/video.h>
#include <iostream>
#include <stdexcept>
using namespace fieldwork;
// Actual installed software source and pixel mapping, not a mocked Gst API.
struct GstSource final:Source {
  GstElement* pipeline=nullptr;GstElement* sink=nullptr;
  explicit GstSource(const char* pattern){
    const std::string desc=std::string("videotestsrc num-buffers=1 pattern=")+pattern+" ! video/x-raw,format=GRAY8,width=3,height=2 ! appsink name=frames sync=false";
    GError* error=nullptr;pipeline=gst_parse_launch(desc.c_str(),&error);
    if(error||!pipeline){std::string msg=error?error->message:"null pipeline";if(error)g_error_free(error);if(pipeline)gst_object_unref(pipeline);pipeline=nullptr;throw std::runtime_error(msg);}
    sink=gst_bin_get_by_name(GST_BIN(pipeline),"frames");
    if(!sink||gst_element_set_state(pipeline,GST_STATE_PLAYING)==GST_STATE_CHANGE_FAILURE){if(sink)gst_object_unref(sink);gst_element_set_state(pipeline,GST_STATE_NULL);gst_object_unref(pipeline);throw std::runtime_error("start failed");}
  }
  ~GstSource()override {gst_element_set_state(pipeline,GST_STATE_NULL);gst_object_unref(sink);gst_object_unref(pipeline);}
  std::optional<Image> next()override {
    GstSample* sample=gst_app_sink_try_pull_sample(GST_APP_SINK(sink),2*GST_SECOND);if(!sample)return {};
    GstVideoInfo info;gst_video_info_init(&info);GstVideoFrame map;
    if(!gst_video_info_from_caps(&info,gst_sample_get_caps(sample))||GST_VIDEO_INFO_FORMAT(&info)!=GST_VIDEO_FORMAT_GRAY8||!gst_video_frame_map(&map,&info,gst_sample_get_buffer(sample),GST_MAP_READ)){gst_sample_unref(sample);return {};}
    const int stride=GST_VIDEO_FRAME_PLANE_STRIDE(&map,0);Image out{static_cast<std::size_t>(GST_VIDEO_INFO_WIDTH(&info)),static_cast<std::size_t>(GST_VIDEO_INFO_HEIGHT(&info)),static_cast<std::size_t>(GST_VIDEO_INFO_WIDTH(&info)),{}};
    if(stride<0||static_cast<std::size_t>(stride)<out.width){gst_video_frame_unmap(&map);gst_sample_unref(sample);return {};}
    const auto* p=static_cast<const std::uint8_t*>(GST_VIDEO_FRAME_PLANE_DATA(&map,0));
    for(std::size_t y=0;y<out.height;++y)out.bytes.insert(out.bytes.end(),p+y*static_cast<std::size_t>(stride),p+y*static_cast<std::size_t>(stride)+out.width);
    gst_video_frame_unmap(&map);gst_sample_unref(sample);return out;
  }
};
int main(int argc,char** argv){gst_init(&argc,&argv);int checks=0;
  for(const auto& item:std::vector<std::pair<const char*,bool>>{{"black",false},{"white",true}}){GstSource source(item.first);auto result=bright(source);if(result!=item.second)throw std::runtime_error("actual source classification mismatch");std::cout<<"PASS actual GStreamer "<<item.first<<" classification\n";++checks;if(source.next())throw std::runtime_error("expected EOS");std::cout<<"PASS actual GStreamer "<<item.first<<" EOS\n";++checks;}
  std::cout<<"SUMMARY "<<checks<<" real software adapter checks\n";gst_deinit();
}
