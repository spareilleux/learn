struct VertexOut {
    float4 position : SV_Position;
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("vertex")]
VertexOut main(uint id : SV_VertexID) {
    const float2 positions[3]={float2(-1,-1),float2(3,-1),float2(-1,3)};
    VertexOut output;
    output.position=float4(positions[id],0.5,1);
    output.uv=positions[id]*0.5+0.5;
    return output;
}
