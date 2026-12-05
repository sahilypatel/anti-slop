"""Drop failed/bot-walled records from a metrics file and emit a retry list."""
import json, re, sys

shots = sys.argv[1]
retry_file = sys.argv[2]
path = f'{shots}/metrics.jsonl'
BLOCK = re.compile(r'access denied|just a moment|security verification|attention required|verifying|403|forbidden|are you a robot|captcha|maintenance|working on it', re.I)
keep, retry = [], {}
seen = set()
for line in open(path):
    if not line.strip():
        continue
    r = json.loads(line)
    if r['url'] in seen:
        continue
    seen.add(r['url'])
    blocked = (not r.get('ok')) or BLOCK.search(r.get('title') or '') or (r.get('words', 0) < 15 and r.get('pageHeight', 0) < 1000)
    hero = (r.get('hero') or {}).get('text', '')
    if BLOCK.search(hero or ''):
        blocked = True
    if blocked:
        retry.setdefault(r['industry'], []).append(r['url'])
    else:
        keep.append(line if line.endswith('\n') else line + '\n')
open(path, 'w').writelines(keep)
json.dump(retry, open(retry_file, 'w'), indent=1)
print('kept', len(keep), 'retry', sum(len(v) for v in retry.values()))
for k, v in retry.items():
    print(k, v)
