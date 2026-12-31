struct VertexOut {
    float4 position : SV_Position;
    [[vk::location(0)]] float3 tint : COLOR0;
};
[shader("vertex")]
VertexOut vertexMain(uint id : SV_VertexID) {
    const float2 positions[3] = {float2(-0.6,-0.5),float2(0.6,-0.5),float2(0,0.6)};
    const float3 colors[3] = {float3(1,0,0),float3(0,1,0),float3(0,0,1)};
    VertexOut output;
    output.position = float4(positions[id],0.5,1);
    output.tint = colors[id];
    return output;
}
[shader("fragment")]
float4 fragmentMain(VertexOut input) : SV_Target0 {
    return float4(input.tint,1);
}
