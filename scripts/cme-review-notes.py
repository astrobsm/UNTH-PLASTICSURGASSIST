"""Collect the reviewers' open concerns from workflow journals into
docs/CME_CONSULTANT_REVIEW.md (unit-module articles) and
docs/CME_LIBRARY_REVIEW.md (CME library articles, keyed by article id).
usage: python scripts/cme-review-notes.py <journal.jsonl> [...]   (merges with what is already in the files)"""
import json, sys, re, os

UUID = re.compile(r'^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$')
TITLES = {a['id']: (a['category'], a['title'], a['batch'])
          for a in json.load(open('src/data/cme/library/manifest.json', encoding='utf8'))['articles']}

FILES = {
    'unit': ('docs/CME_CONSULTANT_REVIEW.md', """# CME articles: points for consultant review

Each lecture-depth article was written by one agent and checked by a second
acting as consultant examiner, who corrected what it could. These are the
points the reviewer could NOT settle with confidence. Please confirm or
correct each one against UNTH practice. Article files are in
src/data/cme/deep/articles/<key>.ts.
"""),
    'library': ('docs/CME_LIBRARY_REVIEW.md', """# CME library articles: points for consultant review

The same process as docs/CME_CONSULTANT_REVIEW.md, for the CME library (the
articles imported from CHAMBER). Each heading is the article id, its
category, batch and title. Article files are in
src/data/cme/library/articles/<id>.ts; a correction reaches readers only when
its batch script in database/content/library is regenerated and run again.
"""),
}


def load(path):
    notes, cur = {}, None
    if os.path.exists(path):
        for line in open(path, encoding='utf8'):
            m = re.match(r'^## (\S+)', line)
            if m: cur = m.group(1); notes[cur] = []
            elif cur and line.startswith('- '): notes[cur].append(line[2:].rstrip('\n'))
    return notes


notes = {k: load(p) for k, (p, _) in FILES.items()}
for path in sys.argv[1:]:
    for line in open(path, encoding='utf8'):
        try: ev = json.loads(line)
        except Exception: continue
        if ev.get('type') != 'result': continue
        r = ev.get('result') or ev.get('value')
        if isinstance(r, dict) and 'concernsForConsultant' in r:
            kind = 'library' if UUID.match(r['key']) else 'unit'
            notes[kind][r['key']] = [c.replace('\n', ' ') for c in r['concernsForConsultant']]


def unit_order(k):
    return [(0, int(x), '') if x.isdigit() else (1, 0, x) for x in k.split('-')]


def library_order(k):
    cat, title, batch = TITLES.get(k, ('', '', 0))
    return (batch, cat, title, k)


for kind, (path, head) in FILES.items():
    if not notes[kind]: continue
    with open(path, 'w', encoding='utf8', newline='\n') as f:
        f.write(head)
        for k in sorted(notes[kind], key=unit_order if kind == 'unit' else library_order):
            if kind == 'library' and k in TITLES:
                cat, title, batch = TITLES[k]
                f.write(f'\n## {k} ({cat}, batch {batch}): {title}\n\n')
            else:
                f.write(f'\n## {k}\n\n')
            for c in notes[kind][k]: f.write(f'- {c}\n')
    print(path, len(notes[kind]), 'articles,', sum(len(v) for v in notes[kind].values()), 'points')
