#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(set=1,binding=0) uniform sampler2D baseColor;
layout(std140,set=1,binding=1) uniform Lighting {
    vec4 lightDirection; // surface to light, xyz
    vec4 eyePosition;    // xyz
    vec4 factors;       // x roughness proxy, y specular strength
} light;
vec3 safeUnit(vec3 p){return p*inversesqrt(max(dot(p,p),1e-12));}
void main(){
    vec3 N=safeUnit(worldNormal);
    vec3 L=safeUnit(light.lightDirection.xyz);
    vec3 V=safeUnit(light.eyePosition.xyz-world);
    vec3 H=safeUnit(L+V);
    float diffuse=max(dot(N,L),0.0);
    float exponent=mix(128.0,4.0,clamp(light.factors.x,0.0,1.0));
    float spec=diffuse>0.0?pow(max(dot(N,H),0.0),exponent)*clamp(light.factors.y,0.0,1.0):0.0;
    vec3 albedo=texture(baseColor,texCoord).rgb;
    outColor=vec4(albedo*(0.12+0.88*diffuse)+vec3(spec),1.0);
}
