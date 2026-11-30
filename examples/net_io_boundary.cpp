// Input: observed peripheral path 0..7. Locate the first stage without supporting evidence.
#include <iostream>
#include <string>
#include <vector>
struct Stage { std::string label; bool passed; };

int main() {
    int mode=0;
    if ((std::cin >> std::ws).peek()!=std::char_traits<char>::eof() && !(std::cin>>mode)) return 1;
    std::vector<Stage> path;
    switch(mode) {
        case 0: case 1: case 7:
            path={{"USB descriptors",true},{"UVC driver",mode!=1},{"isochronous bandwidth",mode!=0},{"frame dequeued",mode==7}};break;
        case 2: case 3:
            path={{"PCI function",true},{"driver bound",mode!=2},{"DMA completion in ring",mode==3},{"interrupt observed",false}};break;
        case 4: {
            const int frames_per_second=48000, slots=2, bits=32, observed_bclk=1536000;
            std::cout<<"required BCLK "<<frames_per_second*slots*bits<<" Hz, measured "<<observed_bclk<<" Hz\n";
            path={{"I2S word select",true},{"bit clock matches slot format",observed_bclk==frames_per_second*slots*bits}};break;
        }
        case 5:path={{"BLE connection",true},{"GATT characteristic discovered",true},{"notifications enabled",false}};break;
        case 6:path={{"Wi-Fi associated",true},{"IP address configured",false},{"service reachable",false}};break;
        default:return 1;
    }
    for(const auto& s:path) {
        if(!s.passed) {std::cout<<"first unverified: "<<s.label<<'\n';return 0;}
        std::cout<<"observed: "<<s.label<<'\n';
    }
    std::cout<<"application received a frame\n";
}

