struct Params { uint count; };
[[vk::binding(0,0)]] ConstantBuffer<Params> params;
[[vk::binding(1,0)]] StructuredBuffer<float> source;
[[vk::binding(2,0)]] RWStructuredBuffer<float> destination;
[shader("compute")]
[numthreads(64,1,1)]
void main(uint3 id : SV_DispatchThreadID) {
    if(id.x < params.count)
        destination[id.x] = source[id.x] * 2.0;
}
