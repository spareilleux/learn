// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
int baselineBytes=1000,candidateBytes=500;
int outside=0,insideMeaningful=7;bool restored=true;
Console.WriteLine($"size reduction={(baselineBytes-candidateBytes)*100/baselineBytes}%");
Console.WriteLine(restored&&outside==0&&insideMeaningful>=8?"coupon PASS":"coupon HOLD");
