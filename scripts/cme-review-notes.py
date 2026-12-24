"""Collect the reviewers' open concerns from workflow journals into docs/CME_CONSULTANT_REVIEW.md.
usage: python scripts/cme-review-notes.py <journal.jsonl> [...]   (merges with what is already in the file)"""
import json, sys, re, os
OUT = 'docs/CME_CONSULTANT_REVIEW.md'
notes = {}
if os.path.exists(OUT):
    cur = None
    for line in open(OUT, encoding='utf8'):
        m = re.match(r'^## (\S+)', line)
        if m: cur = m.group(1); notes[cur] = []
        elif cur and line.startswith('- '): notes[cur].append(line[2:].rstrip('\n'))
for path in sys.argv[1:]:
    for line in open(path, encoding='utf8'):
        try: ev = json.loads(line)
        except Exception: continue
        if ev.get('type') != 'result': continue
        r = ev.get('result') or ev.get('value')
        if isinstance(r, dict) and 'concernsForConsultant' in r:
            notes[r['key']] = [c.replace('\n', ' ') for c in r['concernsForConsultant']]
head = """# CME articles: points for consultant review

Each lecture-depth article was written by one agent and checked by a second
acting as consultant examiner, who corrected what it could. These are the
points the reviewer could NOT settle with confidence. Please confirm or
correct each one against UNTH practice. Article files are in
src/data/cme/deep/articles/<key>.ts.
"""
with open(OUT, 'w', encoding='utf8') as f:
    f.write(head)
    for k in sorted(notes, key=lambda k: [int(x) if x.isdigit() else x for x in re.split(r'[-]', k)]):
        f.write(f'\n## {k}\n\n')
        for c in notes[k]: f.write(f'- {c}\n')
print(len(notes), 'articles,', sum(len(v) for v in notes.values()), 'points')
