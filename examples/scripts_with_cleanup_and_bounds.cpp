#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <optional>
#include <numeric>
#include <string>
#include <vector>
#include <memory>
#include <stdexcept>
#include <utility>
#include <deque>
#include <cstdint>
#include <sstream>

int main(){int originalStatus=7,cleanupStatus=0;bool candidateComplete=false;std::string finalReport="known-good";if(candidateComplete)finalReport="new";std::cout<<"retained_report "<<finalReport<<" returned_status "<<originalStatus<<" cleanup_status "<<cleanupStatus<<'\n';std::vector<std::string> args{"--input","image set.raw","--output","result file.txt"};std::cout<<"preserved_arguments "<<args.size()<<'\n';}
