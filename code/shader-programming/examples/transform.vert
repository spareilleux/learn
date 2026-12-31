#version 450
layout(set=0,binding=0,std140) uniform Camera { mat4 mvp; } camera;
layout(location=0) in vec3 position;
void main() { gl_Position = camera.mvp * vec4(position,1); }
