"""Independent, bounded arithmetic oracle; NOT a Blood compiler or adapter."""
import json
from pathlib import Path

MAX_COUNT = 1024
MAX_MAGNITUDE = 1_000_000

def independent_summary(xs):
    if not isinstance(xs, list):
        return {"error": "InvalidType"}
    if not 1 <= len(xs) <= MAX_COUNT:
        return {"error": "InvalidCount"}
    if any(type(x) is not int for x in xs):
        return {"error": "InvalidType"}
    if any(abs(x) > MAX_MAGNITUDE for x in xs):
        return {"error": "InvalidSample"}
    return {"count": len(xs), "total_mm": sum(xs), "min_mm": min(xs), "max_mm": max(xs)}

def main():
    fixtures = json.loads(Path(__file__).with_name("fixtures.json").read_text(encoding="utf-8"))
    results = []
    for case in fixtures:
        xs = case["values"] if "values" in case else [case["repeat"]["value"]] * case["repeat"]["count"]
        actual = independent_summary(xs)
        results.append({"id": case["id"], "expected": case["expected"],
                        "actual": actual, "pass": actual == case["expected"]})
    report = {"scope": "Python arithmetic reference only; Blood NOT_RUN", "passed": sum(r["pass"] for r in results),
              "total": len(results), "results": results}
    print(json.dumps(report, indent=2, sort_keys=True))
    return 0 if all(r["pass"] for r in results) else 1

if __name__ == "__main__":
    raise SystemExit(main())
