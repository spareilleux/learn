using System;

double Transform(double x) => x * x;
double estimate = (Transform(1) + Transform(3)) / 2;
Console.WriteLine(estimate);
