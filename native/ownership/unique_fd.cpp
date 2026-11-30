// Linux/POSIX exercise: build with g++ -std=c++17 -Wall -Wextra -Werror -pedantic
#include <cassert>
#include <cerrno>
#include <fcntl.h>
#include <unistd.h>
#include <utility>
class UniqueFd {
    int fd_=-1;
public:
    explicit UniqueFd(int fd=-1) noexcept:fd_(fd){}
    ~UniqueFd(){reset();}
    UniqueFd(const UniqueFd&)=delete;
    UniqueFd& operator=(const UniqueFd&)=delete;
    UniqueFd(UniqueFd&& other) noexcept:fd_(other.release()){}
    UniqueFd& operator=(UniqueFd&& other) noexcept {
        if(this!=&other) reset(other.release());
        return *this;
    }
    int get() const noexcept{return fd_;}
    int release() noexcept{return std::exchange(fd_,-1);}
    void reset(int next=-1) noexcept {
        if(next==fd_)return;
        const int old=std::exchange(fd_,next);
        if(old>=0){const int saved=errno;::close(old);errno=saved;}
    }
};
int main(){
    int descriptors[2];assert(::pipe(descriptors)==0);
    UniqueFd reader(descriptors[0]),writer(descriptors[1]);
    const int read_number=reader.get();
    UniqueFd moved(std::move(reader));assert(reader.get()==-1);
    const char input='F';assert(::write(writer.get(),&input,1)==1);
    char output=0;assert(::read(moved.get(),&output,1)==1 && output=='F');
    moved.reset();errno=0;assert(::fcntl(read_number,F_GETFD)==-1 && errno==EBADF);
    const int raw=writer.release();assert(writer.get()==-1);assert(::fcntl(raw,F_GETFD)!=-1);
    assert(::close(raw)==0);
}
