#version 450
layout(location=0) in vec3 normal;
layout(location=0) out vec4 color;
void main() {
    float diffuse=max(0.0,dot(normalize(normal),vec3(0,1,0)));
    color=vec4(vec3(0.3,0.5,0.2)*(0.15 + 0.85*diffuse),1);
}
