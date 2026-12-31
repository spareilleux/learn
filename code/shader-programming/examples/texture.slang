[[vk::binding(0,1)]] Texture2D<float4> albedo;
[[vk::binding(1,1)]] SamplerState linearSampler;
struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return albedo.Sample(linearSampler,input.uv);
}
