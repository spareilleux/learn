// Original synthetic CPU learning fixture; NOT_RUN.
using System;
using System.Linq;
using System.Globalization;
double albedo=0.6,ndotl=0.5;
foreach(int visibility in new[]{1,0})
 Console.WriteLine((albedo*Math.Max(0,ndotl)*visibility).ToString("F2",CultureInfo.InvariantCulture));
