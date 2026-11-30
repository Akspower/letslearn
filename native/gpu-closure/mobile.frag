#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D cameraRGBA;
layout(location = 0) out vec4 color;
void main() { color = texture(cameraRGBA, uv); }
