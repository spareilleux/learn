using System;

double frameMs = 12, budgetMs = 1000.0 / 60;
bool passes = double.IsFinite(frameMs) && frameMs <= budgetMs;
Console.WriteLine(passes);
