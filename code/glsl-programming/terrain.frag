#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(set=1,binding=0) uniform sampler2D coarseAlbedo;
layout(push_constant) uniform Terrain { float detailStrength; float metresToPeriods; } terrain;
void main(){
    vec2 p=world.xz*terrain.metresToPeriods;
    vec2 fp=fwidth(p);
    float visible=1.0-smoothstep(0.25,1.0,max(fp.x,fp.y));
    float micro=sin(6.2831853*p.x)*sin(6.2831853*p.y);
    vec3 albedo=texture(coarseAlbedo,texCoord).rgb;
    albedo*=1.0+clamp(terrain.detailStrength,0.0,0.12)*visible*micro;
    vec3 n=worldNormal*inversesqrt(max(dot(worldNormal,worldNormal),1e-12));
    float light=0.18+0.82*max(dot(n,vec3(0.0,0.8,0.6)),0.0);
    outColor=vec4(albedo*light,1.0);
}
