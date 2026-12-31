struct VertexIn {
    [[vk::location(0)]] float3 position : POSITION;
    [[vk::location(1)]] float3 normal : NORMAL;
};
struct VertexOut {
    float4 position : SV_Position;
    [[vk::location(0)]] float3 normal : NORMAL;
};
[shader("vertex")]
VertexOut main(VertexIn input) {
    VertexOut output;
    output.position=float4(input.position,1);
    output.normal=input.normal;
    return output;
}
