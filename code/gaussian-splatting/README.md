# Gaussian splatting teaching examples

Ten independent C# programs using only System. On .NET 10, a proposed interactive command is e.g. dotnet run examples/01-world-to-splats.cs. This command was not used for the receipt.

Actual Windows execution: SDK 10.0.116 Roslyn csc.dll was invoked directly with .NET 10.0.16 reference assemblies, then assemblies were executed with dotnet exec and a local runtimeconfig targeting Microsoft.NETCore.App 10.0.16. No NuGet restore, new dependencies or GPU. Invariant culture for stable decimal output. The public execution-receipt-windows.json pins exact source SHA-256, observed versus expected stdout and exit status. The exercise sources are under exercises/; one intentionally undefined-name program must fail with CS0103. 10 lesson programs, 7 exercise/edge variants, 1 intentional rejection all passed their scoped checks. Linux/macOS and GPU execution remain NOT_RUN.

Sources: NVIDIA sample documentation, INRIA original paper project, Microsoft C# documentation and Khronos specification. No third-party source code, data, or images included. Review project and data licenses separately before redistributing or training from datasets; preserve notices and provenance.

Repository normalization uses LF as required by Learn. The Windows execution receipt records exact original source bytes; repository-normalization.json maps any changed line endings. Canonical LF versions were not independently recompiled. The original receipt fields are unchanged; only CRLF line endings are normalized.
