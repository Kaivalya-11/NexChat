from device import *
from collections import Counter
from docx import Document
from zipfile import ZipFile
import hashlib
x=Q/'EXECUTION'
def load(f):return json.loads((x/(f+'.json')).read_text(encoding='utf8'))
a=load('TEST_INVENTORY');b=load('TEST_RESULTS');m=load('metrics')
assert len({i['id'] for i in a})==len(a)==len(b)==sum(m['counts'].values())
assert all(all(v==j[k] for k,v in i.items()) for i,j in zip(a,b))
assert Counter(j['status'] for j in b)==m['counts']
assert len({j['screen'] for j in b})==70
assert all((j['status']=='FAIL')==(j['defects']==['BUG-001']) for j in b)
assert [j['id'] for j in b if j['status']=='FAIL']==['TC-004']
assert all((Q/p).is_file() for j in b for p in j['evidence'])
for im in (ev/'screenshots').glob('*.png'):Image.open(im).verify()
assert len(list((Q/'BUG_REPORTS').glob('*.docx')))==3
for f in (Q/'BUG_REPORTS').glob('*.docx'):
 assert not ZipFile(f).testzip()
 xml=ZipFile(f).read('word/document.xml').decode()
 assert 'BUG-001' in xml and len(Document(f).tables)>0
 if f.name.startswith('BUG-'):assert len(Document(f).inline_shapes)==2
for f in [*x.glob('*.json'),*(ev/'logs').glob('*.json'),*(Q/'BUG_REPORTS').glob('*.docx')]:
 t=ZipFile(f).read('word/document.xml').decode() if f.suffix=='.docx' else f.read_text(encoding='utf8')
 assert not re.search(r'Bearer\s+[\w.-]{10,}|eyJ[\w-]{15,}\.|-----BEGIN .*PRIVATE KEY-----|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|[A-Za-z]:\\Users\\',t),f.name
for k in ['D08','D09']:
 t=json.loads((ev/'logs'/(k+'.json')).read_text())
 nodes=[n['bounds'] for n in t['nodes'] if n['label'] in ['Open Messages','Open Friends','Open Communities','Open Circles','Open Requests']]
 assert len(nodes)==5 and len({v[int(k=='D09')] for v in nodes})==1
src=(Q/'EVIDENCE/discovery/sources.md').read_text(encoding='utf8')
hashes=re.findall(r'^\| (.*?) \| ([0-9a-f]{64}) \|',src,re.M)
assert all(hashlib.sha256((Q.parent/f).read_bytes()).hexdigest()==h for f,h in hashes)
done=[j for j in b if j['status'] in ['PASS','FAIL']]
text=f"""# Android execution checkpoint

Run {R} · 23 December 2026 IST. Completed read-only batch. Evidence paths resolve from QA_Testing. The original handover is unchanged. The device authorization blocker from Phase 01 cleared. All {len(hashes)} source hashes matched at preflight and verification. Git HEAD ffb064d24c87ffb35fe531fc2989df24b4924be9 is the parent baseline, not an installed revision.

## Execution boundary

Physical CPH2717, Android 17 API 37, portrait 1080 × 2392, density 480, font scale 1.0, dark theme. Android accessibility service flag 0. Installed com.nativechat.app 1.0.0 (1), target SDK 36, DEBUGGABLE with Expo launcher and actual foreground WebView. The user confirmed a synthetic session and regular and group admin test scope. The selected group's detail fields were disabled. No independent role attribution. No signed-out fixture provided. Metro /status returned running on the matching host project at 8081. No USB reverse observed. Exact EAS profile, artifact ID, live Metro client, delivered JS hash and service origin not established. No external endpoint, database or packet inspection. Host project configuration alone is not runtime evidence.

## Reconciliation

170 planned = 48 PASS + 1 FAIL + 105 BLOCKED + 4 NOT RUN + 10 NOT APPLICABLE + 2 REQUIREMENT CLARIFICATION. Coverage 49/160 (30.6%). Pass rate 48/49 (98.0%). Cases reference all 70 discovery records. Executed cases link 29 screens, 14 component groups, 57 control declarations, 15 field references and 39 workflows. Links are contextual, not tests of every action or API. No claim of complete testing. Unexecuted cases have disposition timestamps. The field matrix counts a related set of variations as one planned case per applicable declaration. Controls on blocked screens are grouped by journey. Partial interaction is not full field coverage.

## Checkpoints and evidence

Redacted snapshots and action records were saved at each step under EVIDENCE/{R}/. Android UIAutomator dumps from /dev/tty were filtered to the target package. Only allowlisted labels and geometry retained. Screenshots retain selected non-account control rectangles only. Gray regions are masks. Keypress, activity and UI dumps were independent observations. No raw identity, QR, status bar or launcher screenshot retained. Screen coordinates in action records are device-specific. Insets and keyboard can move controls. Reacquire bounds before replay. Screenshots are half-size. Commands were based on adb shell dumpsys package, wm size/density, adb shell am start -W -n com.nativechat.app/.MainActivity, adb exec-out uiautomator dump /dev/tty, adb exec-out screencap -p, adb shell input tap, input keyevent 4 and 3, input text, and scoped logcat and meminfo. See AUTOMATION/device.py, observe.py and probe.py. Ad hoc batches H, J normalized Members labels and waited for loading. I dismissed keyboard before cancellation. K lost foreground, so input stopped and L reacquired the target. The scripts describe this run. Use a new run ID and output folder before replay.

| Batch | Checkpoint |
|---|---|
| A, B, F | Android Back returned launcher 3/3 with filter menu expanded. Fback.json records one-second probe. TC-004 → BUG-001. |
| C, G | Filters and five settings sections. Control Back from Settings returned to Chat. |
| D, Q | Dock, Friends, Discover safety, local query and hot resume. No safety action submitted. |
| E, L | Dialog cancellation, privacy, ID and global empty search. No API status inferred. |
| H, I, J | Group tabs, profile, social editors and verified alternate dismissal. H04 used a moving target, H13–14 had collapsed bounds behind keyboard, so excluded. Rechecked with J and I. |
| K | No outcome scored after focus guard stopped input. |

Static finding only: the source mobile-back filter listener should consume the event before root fallback. Live handler ordering unknown. Single scoped memory and log sample in logs/preflight.json. No fatal signature in sampled process buffer is not evidence of crash-free operation. App left at Chat after L05. No changes to app code, device settings or test records on the service.

## Verification and remaining scope

All unique IDs, counts, referenced files, target screenshot decodes, DOCX containers and document body checks passed. Automated pattern scan found no matching credential or personal contact literals in result/summary data. Standard renderer unavailable without soffice. Word automation stalled and was closed. Document reopens and structural checks are not a visual rendering guarantee. No iOS or release extrapolation. Use a new versioned run after obtaining EAS attribution, controlled account and peer fixtures, and explicit authorization for state changes. See TEST_RESULTS.json for each blocked or pending case.

| Case | Screen | Status | Evidence batch |
|---|---|---|---|
"""
for j in b:text+=f"| {j['id']} | {j['screen']} | {j['status']} | {Path(j['evidence'][0]).name} |\n"
(x/'EXECUTION_CHECKPOINT.md').write_text(text,encoding='utf8')
print('Verified',len(b),'tests,',len(done),'executed,',len(hashes),'source hashes, 3 Word files')

