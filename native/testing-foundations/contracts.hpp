#pragma once
#include <algorithm>
#include <cstdint>
#include <optional>
#include <vector>
namespace fieldwork {
struct Stamp { int camera; std::int64_t ms; int clock; };
enum class Decision { accept, count, identity, clock, future, age, skew };
// Bounded nonnegative millisecond timestamps. Limits are educational requirements.
inline Decision assess(const std::vector<Stamp>& frames, std::int64_t now) {
  if (frames.size()!=4) return Decision::count;
  bool seen[4]{};
  for(const auto& f:frames) {
    if(f.camera<0||f.camera>3||seen[f.camera]) return Decision::identity;
    seen[f.camera]=true;
  }
  for(const auto& f:frames) if(f.clock!=1) return Decision::clock;
  for(const auto& f:frames) if(now<0||f.ms<0||f.ms>now) return Decision::future;
  for(const auto& f:frames) if(now-f.ms>100) return Decision::age;
  auto mm=std::minmax_element(frames.begin(),frames.end(),[](auto a,auto b){return a.ms<b.ms;});
  return mm.second->ms-mm.first->ms>5?Decision::skew:Decision::accept;
}
struct Image { std::size_t width,height,stride; std::vector<std::uint8_t> bytes; };
// GRAY8, positive row stride, owned bytes. nullopt means invalid input, not black.
inline std::optional<double> mean(const Image& f) {
  if(!f.width||!f.height||f.stride<f.width||f.stride>f.bytes.size()/f.height) return {};
  double sum=0;
  for(std::size_t y=0;y<f.height;++y) for(std::size_t x=0;x<f.width;++x) sum+=f.bytes[y*f.stride+x];
  return sum/static_cast<double>(f.width)/static_cast<double>(f.height);
}
struct Source { virtual ~Source()=default; virtual std::optional<Image> next()=0; };
struct FakeSource:Source {
  std::vector<std::optional<Image>> script; std::size_t cursor=0;
  explicit FakeSource(std::vector<std::optional<Image>> s):script(std::move(s)){}
  std::optional<Image> next() override { return cursor<script.size()?script[cursor++]:std::nullopt; }
};
inline std::optional<bool> bright(Source& source) {
  const auto frame=source.next(); if(!frame) return {};
  const auto value=mean(*frame); if(!value) return {};
  return *value>=128.0;
}
}
