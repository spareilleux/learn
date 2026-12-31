#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
// Illustrative world-space stripes. When a pixel covers many periods, fade to the mean.
void main(){
    vec2 p=world.xz*8.0;
    vec2 footprint=fwidth(p);
    float footprintMax=max(footprint.x,footprint.y);
    float contrast=1.0-smoothstep(0.25,1.0,footprintMax);
    float wave=0.5+0.5*sin(6.2831853*p.x)*sin(6.2831853*p.y);
    float tone=mix(0.5,wave,contrast);
    vec3 base=mix(vec3(0.24,0.13,0.075),vec3(0.52,0.34,0.19),tone);
    outColor=vec4(base,1.0);
}
