from pathlib import Path
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument
from launch.substitutions import LaunchConfiguration
from launch_ros.actions import Node
from launch_ros.parameter_descriptions import ParameterValue


def generate_launch_description():
    description = (Path(get_package_share_directory('fieldwork_lab')) / 'urdf' / 'camera.urdf').read_text()
    return LaunchDescription([
        DeclareLaunchArgument('rate_hz', default_value='10.0'),
        DeclareLaunchArgument('reliable_subscriber', default_value='false'),
        Node(package='fieldwork_lab', executable='camera_contract', namespace='lab',
             output='screen', parameters=[{
                 'rate_hz': ParameterValue(LaunchConfiguration('rate_hz'), value_type=float),
                 'reliable_subscriber': ParameterValue(LaunchConfiguration('reliable_subscriber'), value_type=bool),
             }]),
        Node(package='robot_state_publisher', executable='robot_state_publisher',
             parameters=[{'robot_description': description}]),
    ])
