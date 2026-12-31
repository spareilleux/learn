public float3 palette(float t) {
    return lerp(float3(0.18,0.12,0.08),float3(0.63,0.49,0.30),saturate(t));
}
