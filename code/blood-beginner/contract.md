# Proposed versioned process contract (not implemented)

Profile: terrain-summary/1. A negotiated, offline worker prototype only.
The Blood function in 08-interop-and-capstone.blood is the numerical core;
there is no JSON parser, subprocess driver or executable in this course.

Host example request: `{"version":"terrain-summary/1","samples_mm":[120,-40,70]}`.
Expected illustrative response: `{"version":"terrain-summary/1","count":3,"total_mm":150,"min_mm":-40,"max_mm":120}`.
Expected errors: InvalidType (JSON/boundary parser), InvalidCount, InvalidSample.
Reject unsupported versions, malformed/duplicate/extra keys, nonintegers
(including booleans), wrong lengths and excessive magnitude, no partial results
or substitute zeros. Empty has no minimum or maximum. Error envelope still
requires implementation and review; never interpret out-of-contract output as success.

Proposed host limits: request and response <= 64 KiB, one JSON object per
request/response, UTF-8 strict, 1..1024 integers in [-1000000,1000000] mm.
Absolute sum <= 1024000000. Validate before allocation and invocation; if
streaming, enforce deadlines and byte caps before buffering. Pin approved
binary and protocol version; no shell invocation or dynamic code. Disposable
least-privilege execution with no secrets, network or writable host mounts.
Require actual supervising process and cleanup evidence, not merely typed
effects. Default OFF, Rust/C# remains authority, no cache assumptions.
The fixtures are compressed only with a repeat descriptor for tutorial size;
expand them before invoking the core. InvalidType cases concern the proposed
host boundary; the typed Blood function cannot receive arbitrary JSON.

Compare exact accepted values and error classification against independent
oracle; test mutations (stale version, malformed record, overflow-related
limits, unknown extra fields, duplicate keys). Compare process startup separate
from compute, identical machine/build settings and overflow semantics,
alternating repeated runs, median/p95 and copy cost. Never use illustrative
numbers as speed measurements. This is not a physical terrain, navigation,
visual render, security or production proof.

Source: [official Blood v0.0.25 FFI](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/ffi.md),
[performance](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/docs/guide/perf.md)
and [security](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/.github/SECURITY.md).
