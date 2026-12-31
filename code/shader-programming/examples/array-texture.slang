[[vk::binding(0,1)]] Texture2DArray<float4> tileLayers;
[[vk::binding(1,1)]] SamplerState linearSampler;
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return tileLayers.Sample(linearSampler,float3(input.uv,1));
}
