using System;

var s = new Splat(1, 2, 3, 0.5);
Console.WriteLine(s.Alpha);
record Splat(double X, double Y, double Z, double Alpha);
