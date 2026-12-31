#!/usr/bin/env python3
"""Detect common UTF-8 mojibake in published course sources.

Do not normalize captured output: a few lessons intentionally reproduce encoding
bugs in the programs they teach. The bounded exceptions below are those literals,
not permission to corrupt prose. This is a targeted regression gate, not a claim
that every possible incorrect encoding can be recognized automatically.
"""
from collections import Counter
from pathlib import Path
import re
import sys

DOCS = Path('src/content/docs')
SUSPECT = re.compile(r'[ÃÂ][\u0080-\u00bf\u0152\u0153\u0160\u0161\u0178\u017d\u017e\u0192\u20ac\u2018-\u203a]|â[\u0080-\u00bf\u20ac\u2018-\u203a](?:[\u0080-\u00bf\u20ac\u2018-\u203a])?|ð[\u0080-\u00bf\u20ac\u2018-\u203a]|\ufffd|[\u0080-\u009f]')
# The GA lesson quotes the actual faulty arrow output (18 rows and one
# explanation); its journal mentions the same defect. Java and Typesafe AI
# intentionally document terminal/pipe decoding faults.
INTENTIONAL = {
    'ga-ai/23-harmonic-distance-and-path.md': {'â†’': 19},
    'ga-ai/journal.md': {'â†’': 1},
    'java-for-csharp/12-standard-library.md': {'�': 1},
    'java-for-csharp/journal.md': {'�': 2},
    'typesafe-ai-system-one/journal.md': {'â€”': 1},
}


def issues(relative: str, content: str) -> list[tuple[int, str]]:
    key = relative.removeprefix('fr/').removeprefix('es/')
    budget = Counter(INTENTIONAL.get(key, {}))
    bad = []
    for line_no, line in enumerate(content.splitlines(), 1):
        for hit in SUSPECT.finditer(line):
            value = hit.group()
            # Avoid consuming part of a valid intentional literal by a broader regex.
            if budget[value] > 0:
                budget[value] -= 1
            else:
                bad.append((line_no, value))
    return bad


def self_test() -> None:
    assert not issues('fr/course.md', 'Créée à Toulouse — voilà · ¿por qué? →')
    assert issues('fr/course.md', 'crÃ©e Lâ€™idÃ©e')
    assert issues('es/course.md', 'VÃ©rtices Â¿quÃ©?')
    assert issues('course.md', 'h�llo')
    assert not issues('fr/ga-ai/journal.md', 'captured `â†’`')
    assert issues('fr/ga-ai/journal.md', 'captured `â†’` and crÃ©e')
    assert issues('es/ga-ai/journal.md', 'â†’ then â†’')
    assert not issues('es/typesafe-ai-system-one/journal.md', '`â€”`')
    print('encoding self-test: 8 checks passed')


def main() -> int:
    if '--self-test' in sys.argv:
        self_test()
        return 0
    failures = 0
    scanned = 0
    for path in sorted(DOCS.rglob('*')):
        if not path.is_file() or path.suffix not in {'.md', '.mdx'}:
            continue
        scanned += 1
        rel = path.relative_to(DOCS).as_posix()
        try:
            content = path.read_bytes().decode('utf-8', errors='strict')
        except UnicodeError as error:
            print(f'{rel}: invalid UTF-8: {error}')
            failures += 1
            continue
        for line, token in issues(rel, content):
            print(f'{rel}:{line}: suspicious encoding {token!r}')
            failures += 1
    print(f'encoding: {scanned} course documents checked; {failures} unexpected sequences')
    return 1 if failures else 0


if __name__ == '__main__':
    raise SystemExit(main())
