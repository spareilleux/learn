struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    float p = saturate(input.uv.x);
    float3 color = lerp(float3(0.18,0.12,0.08),float3(0.63,0.49,0.30),p);
    return float4(color,1);
}
