// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
var pieces=new[]{(localX:2,parentX:10),(localX:-1,parentX:10)};
foreach(var p in pieces) Console.WriteLine(p.localX+p.parentX);
