#version 450
layout(location=0) in vec2 uv;
layout(location=0) out vec4 color;
void main() {
    float p=clamp(uv.x,0.0,1.0);
    color=vec4(mix(vec3(0.18,0.12,0.08),vec3(0.63,0.49,0.30),p),1);
}
