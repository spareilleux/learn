using System;

double frameMs = double.NaN, budgetMs = 1000.0 / 60;
bool passes = double.IsFinite(frameMs) && frameMs <= budgetMs;
Console.WriteLine(passes);
