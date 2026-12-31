struct Camera { float4x4 mvp; };
[[vk::binding(0,0)]] ConstantBuffer<Camera> camera;
struct VertexIn {
    [[vk::location(0)]] float3 position : POSITION;
};
[shader("vertex")]
float4 main(VertexIn input) : SV_Position {
    return mul(camera.mvp,float4(input.position,1));
}
