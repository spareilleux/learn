struct FragmentIn {
    [[vk::location(0)]] float2 uv : TEXCOORD0;
};
float3 stone(float2 uv) {
    float band=0.5+0.5*sin(uv.y*24.0+sin(uv.x*5.0));
    float width=max(fwidth(band),0.001);
    float detail=smoothstep(0.5-width,0.5+width,band);
    return lerp(float3(0.16,0.12,0.09),float3(0.44,0.34,0.22),detail);
}
[shader("fragment")]
float4 main(FragmentIn input) : SV_Target0 {
    return float4(stone(input.uv),1);
}
