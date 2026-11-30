// MIT-licensed original teaching plugin; rebuilt for the target ABI.
#include <gst/gst.h>
#include <gst/base/gstbasetransform.h>
#include <gst/video/video.h>
#include <algorithm>
#ifndef PACKAGE
#define PACKAGE "fieldwork"
#endif
struct FieldworkBias { GstBaseTransform parent; GstVideoInfo info; gint bias; };
struct FieldworkBiasClass { GstBaseTransformClass parent; };
G_DEFINE_TYPE(FieldworkBias,fieldwork_bias,GST_TYPE_BASE_TRANSFORM)
static void set_property(GObject* object,guint id,const GValue* value,GParamSpec* pspec){auto* self=reinterpret_cast<FieldworkBias*>(object);if(id==1)g_atomic_int_set(&self->bias,g_value_get_int(value));else G_OBJECT_WARN_INVALID_PROPERTY_ID(object,id,pspec);}
static void get_property(GObject* object,guint id,GValue* value,GParamSpec* pspec){auto* self=reinterpret_cast<FieldworkBias*>(object);if(id==1)g_value_set_int(value,g_atomic_int_get(&self->bias));else G_OBJECT_WARN_INVALID_PROPERTY_ID(object,id,pspec);}
static gboolean set_caps(GstBaseTransform* base,GstCaps* input,GstCaps* output){auto* self=reinterpret_cast<FieldworkBias*>(base);return gst_caps_is_equal(input,output)&&gst_video_info_from_caps(&self->info,input)&&GST_VIDEO_INFO_FORMAT(&self->info)==GST_VIDEO_FORMAT_GRAY8;}
static GstFlowReturn transform_ip(GstBaseTransform* base,GstBuffer* buffer){auto* self=reinterpret_cast<FieldworkBias*>(base);GstVideoFrame frame;
 if(!gst_video_frame_map(&frame,&self->info,buffer,GST_MAP_READWRITE)){GST_ELEMENT_ERROR(base,RESOURCE,READ,("Cannot map GRAY8 frame"),("Check buffer size, video metadata and memory mapping support"));return GST_FLOW_ERROR;}
 auto* data=static_cast<guint8*>(GST_VIDEO_FRAME_PLANE_DATA(&frame,0));const int stride=GST_VIDEO_FRAME_PLANE_STRIDE(&frame,0),bias=g_atomic_int_get(&self->bias);
 for(int y=0;y<GST_VIDEO_FRAME_HEIGHT(&frame);++y)for(int x=0;x<GST_VIDEO_FRAME_WIDTH(&frame);++x)data[y*stride+x]=static_cast<guint8>(std::min(255,int(data[y*stride+x])+bias));
 gst_video_frame_unmap(&frame);return GST_FLOW_OK;
}
static void fieldwork_bias_class_init(FieldworkBiasClass* klass){auto* object=G_OBJECT_CLASS(klass);object->set_property=set_property;object->get_property=get_property;
 g_object_class_install_property(object,1,g_param_spec_int("bias","Bias","Saturating code-value increment, not exposure compensation",0,255,0,static_cast<GParamFlags>(G_PARAM_READWRITE|G_PARAM_STATIC_STRINGS)));
 auto* element=GST_ELEMENT_CLASS(klass);gst_element_class_set_static_metadata(element,"Fieldwork grayscale bias","Filter/Effect/Video","Stride-aware teaching transform","Aditya Kumar Sharma / Fieldwork contributors");
 GstCaps* caps=gst_caps_from_string("video/x-raw,format=GRAY8,width=[1,2147483647],height=[1,2147483647],framerate=[0/1,2147483647/1]");
 gst_element_class_add_pad_template(element,gst_pad_template_new("sink",GST_PAD_SINK,GST_PAD_ALWAYS,caps));gst_element_class_add_pad_template(element,gst_pad_template_new("src",GST_PAD_SRC,GST_PAD_ALWAYS,caps));gst_caps_unref(caps);
 auto* transform=GST_BASE_TRANSFORM_CLASS(klass);transform->set_caps=set_caps;transform->transform_ip=transform_ip;transform->passthrough_on_same_caps=FALSE;
}
static void fieldwork_bias_init(FieldworkBias* self){gst_video_info_init(&self->info);self->bias=0;gst_base_transform_set_in_place(GST_BASE_TRANSFORM(self),TRUE);gst_base_transform_set_passthrough(GST_BASE_TRANSFORM(self),FALSE);}
static gboolean plugin_init(GstPlugin* plugin){return gst_element_register(plugin,"fieldworkbias",GST_RANK_NONE,fieldwork_bias_get_type());}
GST_PLUGIN_DEFINE(GST_VERSION_MAJOR,GST_VERSION_MINOR,fieldworkbias,"Original stride-aware teaching plugin",plugin_init,"1.0","MIT/X11","Fieldwork","https://gstreamer.freedesktop.org/")
