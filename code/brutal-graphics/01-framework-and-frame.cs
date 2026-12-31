// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var submitted = new[]{10,11};
var completed = new[]{10,9};
for(int i=0;i<submitted.Length;i++)
    Console.WriteLine(completed[i]>=submitted[i]?"reuse":"wait");
