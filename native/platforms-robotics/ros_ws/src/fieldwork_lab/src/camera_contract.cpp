#include <rclcpp/rclcpp.hpp>
#include <sensor_msgs/msg/image.hpp>
#include <std_srvs/srv/set_bool.hpp>
#include <rcl_interfaces/msg/parameter_descriptor.hpp>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <memory>
#include <stdexcept>

// Synthetic images, not a camera driver. Default mutually-exclusive callback
// group and single-thread executor serialize the enabled/sequence state.
class CameraContract final : public rclcpp::Node {
public:
  CameraContract() : Node("camera_contract") {
    rcl_interfaces::msg::ParameterDescriptor startup;
    startup.read_only = true;
    startup.description = "Startup-only setting; restart with a new launch value.";
    const auto hz = declare_parameter<double>("rate_hz", 10.0, startup);
    const auto reliable = declare_parameter<bool>("reliable_subscriber", false, startup);
    if (!std::isfinite(hz) || hz < 1.0 || hz > 100.0)
      throw std::invalid_argument("rate_hz must be finite and in [1, 100]");
    auto sensor_qos = rclcpp::SensorDataQoS();
    publisher_ = create_publisher<sensor_msgs::msg::Image>("image", sensor_qos);
    auto subscriber_qos = rclcpp::SensorDataQoS();
    if (reliable) subscriber_qos.reliable(); // Deliberate incompatible experiment.
    subscriber_ = create_subscription<sensor_msgs::msg::Image>(
      "image", subscriber_qos, [this](sensor_msgs::msg::Image::ConstSharedPtr msg) {
        if (msg->encoding != "mono8" || msg->height != 16 || msg->width != 16 ||
            msg->step != 16 || msg->data.size() != 256) {
          RCLCPP_ERROR(get_logger(), "Unexpected synthetic image contract");
          return;
        }
        // Timestamp is creation time from this node's ROS clock. The timer is
        // a wall timer: simulation-time replay uses a separate subscriber.
        RCLCPP_INFO(get_logger(), "received byte=%u frame=%s stamp=%d.%09u",
          static_cast<unsigned>(msg->data.front()), msg->header.frame_id.c_str(),
          msg->header.stamp.sec, msg->header.stamp.nanosec);
      });
    service_ = create_service<std_srvs::srv::SetBool>("enable",
      [this](const std::shared_ptr<std_srvs::srv::SetBool::Request> request,
             std::shared_ptr<std_srvs::srv::SetBool::Response> response) {
        enabled_ = request->data;
        response->success = true;
        response->message = enabled_ ? "synthetic publisher enabled" : "synthetic publisher paused";
      });
    timer_ = create_wall_timer(
      std::chrono::duration_cast<std::chrono::nanoseconds>(std::chrono::duration<double>(1.0/hz)),
      [this] {
        if (!enabled_) return;
        sensor_msgs::msg::Image image;
        image.header.stamp = now();
        image.header.frame_id = "camera_optical";
        image.height = image.width = image.step = 16;
        image.encoding = "mono8";
        image.is_bigendian = 0;
        image.data.assign(256, static_cast<std::uint8_t>(sequence_++ & 255U));
        publisher_->publish(image);
      });
  }
private:
  bool enabled_ = true;
  std::uint32_t sequence_ = 0;
  rclcpp::Publisher<sensor_msgs::msg::Image>::SharedPtr publisher_;
  rclcpp::Subscription<sensor_msgs::msg::Image>::SharedPtr subscriber_;
  rclcpp::Service<std_srvs::srv::SetBool>::SharedPtr service_;
  rclcpp::TimerBase::SharedPtr timer_;
};
int main(int argc, char** argv) {
  rclcpp::init(argc, argv);
  int result = 0;
  try { rclcpp::spin(std::make_shared<CameraContract>()); }
  catch (const std::exception& e) { std::cerr << e.what() << '\n'; result = 1; }
  rclcpp::shutdown();
  return result;
}
