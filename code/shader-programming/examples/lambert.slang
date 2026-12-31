struct Surface {
    [[vk::location(0)]] float3 normal : NORMAL;
};
float3 shade(float3 n,float3 l,float3 albedo) {
    float diffuse = max(0.0,dot(normalize(n),normalize(l)));
    return albedo * (0.15 + 0.85*diffuse);
}
[shader("fragment")]
float4 main(Surface input) : SV_Target0 {
    return float4(shade(input.normal,float3(0,1,0),float3(0.3,0.5,0.2)),1);
}
