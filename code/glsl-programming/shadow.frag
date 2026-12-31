#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(std140,set=2,binding=0) uniform ShadowData {
    mat4 lightViewProjection;
    vec4 inverseMapSizeBias; // xy inverse size, z depth bias; w unused
} shadowData;
layout(set=2,binding=1) uniform sampler2DShadow depthMap;
float visibility(vec3 p){
    vec4 clip=shadowData.lightViewProjection*vec4(p,1.0);
    if(clip.w<=1e-6)return 1.0;
    vec3 q=clip.xyz/clip.w;
    vec2 uv=q.xy*0.5+0.5;
    if(any(lessThan(uv,vec2(0)))||any(greaterThan(uv,vec2(1)))||q.z<0||q.z>1)return 1.0;
    float ref=q.z-shadowData.inverseMapSizeBias.z;
    float result=0;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
        vec2 tap=uv+vec2(x,y)*shadowData.inverseMapSizeBias.xy;
        result+=texture(depthMap,vec3(tap,ref));
    }
    return result/9;
}
void main(){
    float v=visibility(world);
    outColor=vec4(vec3(0.37,0.23,0.12)*(0.18+0.82*v),1.0);
}
