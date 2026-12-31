#version 450
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 uv;
layout(std140,set=0,binding=0) uniform Scene {
    mat4 viewProjection;
    mat4 model;
    mat4 normalMatrix;
} scene;
layout(location=0) out vec3 world;
layout(location=1) out vec3 worldNormal;
layout(location=2) out vec2 texCoord;
void main(){
    vec4 p=scene.model*vec4(position,1.0);
    world=p.xyz;
    worldNormal=mat3(scene.normalMatrix)*normal;
    texCoord=uv;
    gl_Position=scene.viewProjection*p;
}
