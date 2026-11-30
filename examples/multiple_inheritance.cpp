#include <cassert>
#include <iostream>
struct Device {int id=7;virtual ~Device()=default;};
struct Camera:virtual Device {virtual const char* name()const{return "camera";}};
struct Clock:virtual Device {int ticks=10;};
struct Rig:Camera,Clock {const char* name()const override{return "rig";}};
int main(){Rig rig;Camera* camera=&rig;Clock* clock=dynamic_cast<Clock*>(camera);
    assert(clock==static_cast<Clock*>(&rig));
    Device* via_camera=camera;Device* via_clock=clock;
    assert(via_camera==via_clock);
    std::cout<<camera->name()<<" shared base "<<(via_camera==via_clock)<<'\n';
    Camera standalone;assert(dynamic_cast<Clock*>(&standalone)==nullptr);
    std::cout<<"failed pointer cast is null\n";
}
