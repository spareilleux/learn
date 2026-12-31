// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var centimetres=new[]{0,100,200};
var indices=new[]{0,1,2};
Console.WriteLine(centimetres[2]/100);
Console.WriteLine(indices.All(i=>i>=0 && i<centimetres.Length));
