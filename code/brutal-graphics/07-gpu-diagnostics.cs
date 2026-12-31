// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
using System.Globalization;
long start=1000,end=7000;double nsPerTick=2;
Console.WriteLine(((end-start)*nsPerTick/1e6).ToString("F3",CultureInfo.InvariantCulture)+" ms");
var ms=new[]{10,11,11,12,50};
Console.WriteLine($"median={ms[2]}, p95={ms[(int)Math.Ceiling(.95*ms.Length)-1]}");
