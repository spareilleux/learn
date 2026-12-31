#version 450
layout(location=0) in vec3 world;
layout(location=1) in vec3 worldNormal;
layout(location=2) in vec2 texCoord;
layout(location=0) out vec4 outColor;
layout(push_constant) uniform DebugChoice { int mode; } debug;
void main(){
    vec3 n=worldNormal*inversesqrt(max(dot(worldNormal,worldNormal),1e-12));
    if(debug.mode==1)outColor=vec4(0.5+0.5*n,1.0);
    else if(debug.mode==2)outColor=vec4(fract(texCoord),0.0,1.0);
    else outColor=vec4(vec3(gl_FragCoord.z),1.0);
}
