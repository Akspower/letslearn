// Source-reviewed integration pattern. OpenCV build/execution is not claimed.
#pragma once
#include <gst/gst.h>
#include <gst/video/video.h>
#include <opencv2/core.hpp>
#include <stdexcept>
inline cv::Mat copy_gray_sample(GstSample* sample) {
    if (!sample) throw std::invalid_argument("null sample");
    GstCaps* caps = gst_sample_get_caps(sample); // borrowed; caller retains sample
    GstBuffer* buffer = gst_sample_get_buffer(sample); // borrowed
    GstVideoInfo info;
    if (!caps || !buffer || !gst_video_info_from_caps(&info, caps) ||
        GST_VIDEO_INFO_FORMAT(&info) != GST_VIDEO_FORMAT_GRAY8)
        throw std::runtime_error("GRAY8 sample required");
    GstVideoFrame frame;
    if (!gst_video_frame_map(&frame, &info, buffer, GST_MAP_READ))
        throw std::runtime_error("CPU video mapping failed");
    struct Unmap { GstVideoFrame* f; ~Unmap(){gst_video_frame_unmap(f);} } guard{&frame};
    const int stride = GST_VIDEO_FRAME_PLANE_STRIDE(&frame, 0);
    if (stride <= 0) throw std::runtime_error("This adapter requires positive stride");
    cv::Mat borrowed(GST_VIDEO_FRAME_HEIGHT(&frame), GST_VIDEO_FRAME_WIDTH(&frame),
                     CV_8UC1, GST_VIDEO_FRAME_PLANE_DATA(&frame, 0),
                     static_cast<std::size_t>(stride));
    return borrowed.clone(); // owned bytes survive map/sample release; explicit copy
}
