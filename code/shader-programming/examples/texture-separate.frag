#version 450
layout(set=1,binding=0) uniform texture2D albedo;
layout(set=1,binding=1) uniform sampler linearSampler;
layout(location=0) in vec2 uv;
layout(location=0) out vec4 color;
void main() { color = texture(sampler2D(albedo,linearSampler),uv); }
