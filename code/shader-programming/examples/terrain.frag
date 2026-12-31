#version 450
layout(location=0) in vec2 uv;
layout(location=0) out vec4 color;
void main() {
    float band=0.5+0.5*sin(uv.y*24.0+sin(uv.x*5.0));
    float width=max(fwidth(band),0.001);
    float detail=smoothstep(0.5-width,0.5+width,band);
    color=vec4(mix(vec3(0.16,0.12,0.09),vec3(0.44,0.34,0.22),detail),1);
}
