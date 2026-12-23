from device import *
from collections import Counter
import hashlib,html
out=Q/'EXECUTION'
def doc(k):return next(D.glob(k+'*.md')).read_text(encoding='utf8')
def rows(k,kind):
 for l in doc(k).splitlines():
  if l.startswith('| '+kind+'-'):yield [html.unescape(t.strip()) for t in l.strip('|').split('|')]
screens={a[0]:a[1] for a in rows('02','SCREEN')}
controls=list(rows('03','ELEMENT'))
inputs=[r for r in rows('03','INPUT') if len(r)>=8]
apis=list(rows('04','API'))
flows=list(rows('05','FLOW'))
def num(t,n):return t+'-'+str(n).zfill(3)
def records(n):
 return [x for x in controls if str(n).zfill(3) in x[2].split(', ')]
build='CPH2717 Android 17 API 37 • NexChat com.nativechat.app 1.0.0 (1), Expo development client • EAS build ID and live JS revision unverified'
inv=[];res=[]
def save():
 for name,obj in [('TEST_INVENTORY',inv),('TEST_RESULTS',res)]:
  (out/(name+'.json')).write_text(json.dumps(obj,indent=2,ensure_ascii=False),encoding='utf8')
def case(i,n,what,expected,status='BLOCKED',actual='No authorized write or independent fixture available.',evs='',elements='',ins='',api='',pri='P1',steps=None,basis='Navigation contract and visible control semantics',pre='Signed-in synthetic session, foreground development client',data='Synthetic regular user and group administrator scope. No identity recorded.'):
 sid=num('SCREEN',n)
 ids=[num('ELEMENT',int(a)) for a in elements.split()]
 group=[r for r in controls if r[0] in ids] if ids else records(n)
 if not ids and status not in ['PASS','FAIL']:ids=[r[0] for r in group]
 fields=[num('INPUT',int(a)) for a in ins.split()]
 if not fields and status not in ['PASS','FAIL']:fields=[r[0] for r in inputs if r[1] in ids]
 evidence=[];st=[];ts=now()
 for s in evs.split():
  if '.' in s:evidence.append('EVIDENCE/'+R+'/logs/'+s);continue
  t=json.loads((ev/'logs'/(s+'.json')).read_text());ts=t['timestamp']
  st.append(t['action']);evidence.extend(['EVIDENCE/'+R+'/'+a+s+b for a,b in [('logs/','.json'),('screenshots/','.png')]])
 if not evidence:evidence=['EVIDENCE/'+R+'/logs/preflight.json']
 if not steps:steps=st or ['Establish required safe fixture',what,'Verify result and return to baseline']
 if i==4:ts=json.loads((ev/'logs/A01.json').read_text())['timestamp']
 if isinstance(steps,str):steps=steps.split('|')
 item=dict(id=num('TC',i),screen=sid,title=screens[sid],components=sorted(set(x[1] for x in group)) if ids else [],elements=ids,inputs=fields,apis=[num('API',int(a)) for a in api.split()],workflows=[x[0] for x in flows if sid in x[1]],scenario=what,priority=pri,preconditions=pre,data=data,steps=steps,expected=expected,basis=basis)
 inv.append(item);res.append(dict(**item,status=status,actual=actual,run=R,device_build=build,timestamp=ts,evidence=evidence,defects=['BUG-001'] if status=='FAIL' else []))
def ok(i,n,what,expected,actual,evs,elements='',ins='',api='',pri='P1',**kw):
 case(i,n,what,expected,'PASS',actual,evs,elements,ins,api,pri,**kw)
ok(1,1,'Identify native development client and first usable signed-in surface','Target package is debuggable, includes Expo dev launcher and displays functional Chat controls','Package flags, Expo launcher activity, focused MainActivity and native hierarchy confirmed. Cold splash not sampled.','preflight.json A00',pri='P0',steps='Inspect package and focus|Dump target hierarchy|Check Chat controls')
ok(2,5,'Check top row and homepage entry points','Chat, search, settings, Discover, story slot and Messages are exposed','Expected labels present on the active Android surface. Avatar pixels excluded.','A00','312 313 315',basis='Homepage and story shortcut requirements')
ok(3,6,'Expand filter menu','Three additional categories appear together','Communities, Circles and Requests appeared after tapping the chevron.','A00 A01','311 450 451 452',basis='Supplied dropdown sketch')
case(4,6,'Dismiss open filter menu with Android Back','Menu closes and Chat stays foreground','FAIL','Android launcher became foreground after one Back on all three attempts. Warm start restored Chat.','A00 A01 B00 B01 back.log F00 F01 Fback.json F02','311',pri='P1',steps='Open Chat in foreground|Tap More message filters|Confirm three options|Send one Android KEYCODE_BACK|Inspect foreground activity',basis='Android nested dismissal convention and mobile-web/test.cjs filter back assertion')
ok(5,1,'Warm recovery after losing foreground','Return to usable home without login or red screen','Warm launches reported 151 and 137 ms TotalTime. Chat and filters visible after each. Values are Android activity times only.','back.log B00 C00',pri='P0',steps='After Back returns launcher, start com.nativechat.app/.MainActivity with am start -W|Observe restored Chat')
for i,(label,a,b,elem) in enumerate([('Direct Messages','C00','C01',448),('Channels','C01','C02',449),('All','C02','C03',447),('Communities','C04','C05',450),('Circles','C07','C08',451),('Requests','C10','C11',452)],6):
 ok(i,6,'Select '+label,'List responds to selection. Extra menu collapses on choice.', ['Two anonymous click targets beyond static controls compared with three initially.','Channels highlight replaced Direct Messages. One result row retained. Selected-style evidence in screenshot.','Three anonymous targets restored.','No communities yet.','No circle chats or updates yet.','No requests yet.'][i-6],a+' '+b,'310 '+str(elem))
ok(12,13,'Enter Settings directly','Five categories appear without old sidebar','Settings, identity control and all five categories exposed.','C12 C13','313 342 344',basis='Settings sketch and direct-entry instruction')
ok(13,14,'Expand and collapse conversation menu','Menu exposes chat, group and search entry points, then dismisses','Start direct message, Create channel, Search all messages and group action appeared then disappeared.','C13 C14 C15','340 346 347 348 349')
save()
for j,(title,check) in enumerate([('Appearance','Light mode action and font choices'),('Chat & Messaging','Enter to send'),('Notifications & Sound','Message Alert Chimes and test sound button'),('Privacy & Security','Privacy and receipt controls'),('Account & System','My ID and Logout')]):
 k=16+2*j
 ok(14+j,15+j,'Visit '+title+' and return','Category body replaces overview. Back arrow restores category list.',check+' exposed. Overview restored without editing.',f'C{k-1} C{k} C{k+1}',f'{458+j} 339')
ok(19,13,'Close Settings','Chat visible again','Chat header and bottom dock returned','C25 C26','341')
ok(20,42,'Open Communities from dock','Communities panel and floating navigation appear','Communities close control and five destinations detected. Data load not established.','D00 D01','455 232',api='31')
ok(21,44,'Switch to Circles without leaving panel','Circles with shared updates and dock','Create Circle, Shared with you, empty updates and five destinations detected','D01 D02','456 218',api='31')
ok(22,47,'Switch to Requests','Introductions or empty state and dock','No pending introductions and five destinations','D02 D03','457',api='31')
ok(23,10,'Go to Friends from social navigation','All Friends tab and other friend tabs','Friends list with Chat action. Social panel closed.','D03 D04','454 327',api='17')
ok(24,11,'Switch to friend requests','Friend requests view replaces list','Chat row disappeared, Requests tab selected. No request accepted.','D04 D05','327',api='18')
ok(25,12,'Select Add Friends then return','Username field available only in Add Friends','One EditText appeared, then disappeared on All Friends.','D05 D06 D07','327 328','43')
ok(26,7,'Open Friends navigation and return home','Vertical dock with five destinations leads to Chat','Five actions appeared. Open Messages restored inbox.','D07 D08 D09','305 307 453')
ok(27,9,'Discover entry and safety menu','Recommendations surface and dismissible safety options','Find your people and introduction field visible. Clickable count changed 7 to 9 to 7 with two safety taps.','D09 D10 D11 D12','315 299','37','31')
ok(28,7,'Return from Discover via navigation','Chat home restored','Open Messages returned to inbox.','D12 D13 D14','305 453')
ok(29,5,'Toggle local search field','Input appears and closes without losing inbox','EditText added then removed. Discover and story row returned.','D14 D15 D16','312 314','38')
ok(30,1,'Home and hot resume','Same synthetic session returns without login or visible crash','Chat and five destinations restored. Single am start -W HOT activity sample 71 ms, not full screen render time.','D16 D17',pri='P0',steps='At Chat press Android Home|Wait one second|am start -W -n com.nativechat.app/.MainActivity|Inspect native hierarchy')
ok(31,21,'Open Create channel and cancel','Form opens and close returns to menu','Channel Name, Cancel and Close exposed. Modal removed. No create operation.','E00 E01 E02 E03 E04','347 157','19 20')
ok(32,20,'Open DM picker and cancel','Dismiss without selecting recipient','DM close control appeared and disappeared. Settings menu retained.','E04 E05 E06','346 181')
ok(33,38,'Open and close global search','Search dialog appears and closes','Search close control appeared over workspace then disappeared.','E06 E07 E08','348 289 290','36')
ok(34,50,'Open social Privacy and close','Privacy dialog then previous settings detail','Close Privacy appeared. Previous security controls restored.','E08 E09 E10 E11 E12','354 232',api='31')
ok(35,48,'Open My ID without sharing','ID actions available and dialog closes','Copy ID and Scan QR exposed. Returned to Account then Chat. No identity saved.','E12 E13 E14 E15 E16 E17','355 225 232',api='31')
save()
ok(36,13,'Use system Back on Settings overview','Return to Chat without leaving package','Target remained foreground and Chat controls replaced Settings.','G00 G01 Gback.json G02','313',steps='Tap Open settings|Press KEYCODE_BACK once|Inspect foreground and Chat controls')
ok(37,5,'Focus and whitespace normalization','Focused search with whitespace retains same rows as blank query','Two conversation controls remained at the same bounds with two spaces entered.','Q00 Q01 Q02','312 314','38',data='Two ASCII spaces via adb input text %s%s')
ok(38,5,'No-match search, clear and close','Nonmatching term shows empty feedback. Clearing restores rows.','No matching conversations appeared with zero result buttons, then two returned and closing restored shortcuts.','Q02 Q03 Q04 Q05','312 314','38',data='QAvoid846521 following whitespace')
save()
ok(39,21,'Inspect empty channel form','Creation disabled with no name','Create submit Button reported enabled=false with two blank form fields.','E03','157 158 159','19 20',steps='Open settings menu|Open Create channel|Leave fields blank|Read submit state',basis='Required channel name contract')
ok(40,22,'Open and dismiss group management','Selected group has a settings surface and can be closed','Channel Settings, General Info and Members controls appeared. Closing returned to the menu.','H00 H01 H02 H03 H05 H06','349 142 143','16 17','10')
ok(41,8,'Visit profile without saving','Profile editor and optional return navigation','Name, Status Text, Presence Status, Continue visible. Dock restored Chat without saving.','H07 H08 H09 H10','342 323 324 325','40 41 42')
ok(42,45,'Open new circle editor','Circle form provides name and status fields','Two EditTexts visible and first focused. Keyboard overlapped bottom viewport.','H10 H11 H12 I00','218 195 196','23 24')
ok(43,45,'Dismiss keyboard then cancel new circle','Back dismisses keyboard and cancel returns to Circles','Cancel initially had zero exposed height. After Back, Cancel restored Circles. Initial H13/H14 coordinate attempts were inconclusive and are excluded.','I00 I01 I02','201','23 24',steps='Focus new circle name|Dismiss soft keyboard with system Back|Tap Cancel at refreshed bounds')
ok(44,43,'Visit community editor and cancel','Editor appears. Cancel returns to community list without requesting creation.','Create community and Cancel exposed. Keyboard dismissed. Create Community and Scan or share QR restored.','I02 I03 I04 I05 I06','217 201 195','23 26 27')
ok(45,7,'Return from Communities to home','Open Messages restores chat workspace','Chat and search available.','I06 I07','453')
save()
ok(46,67,'Switch loaded group settings between General Info and Members','Switching changes the panel, returning restores details.','Two disabled detail fields disappeared on Members and returned on General Info. No role inferred. The H04 tap during loading was excluded.','J02 J03 J04 J05 J06','349 144 143 142','16 17','10')
ok(47,6,'Dismiss expanded menu using chevron','Second tap collapses options and keeps Chat visible','Three options disappeared. Inbox remained foreground. Verified workaround.','J08 J09 J10','311')
ok(48,7,'Verify vertical and bottom dock layout','Vertical control centers share x on Friends and horizontal centers share y at home','Five action bounds aligned vertically on D08 and horizontally on D09.','D08 D09','305 307',pri='P2',steps='Inspect Friends vertical dock bounds|Select Messages|Compare home action rectangles')
save()
ok(49,69,'Search with unlikely synthetic text and dismiss','Visible no-result feedback followed by return to Chat','No results found displayed after three seconds. Close restored Chat. HTTP response was not captured.','L00 L01 L02 L03 L04 L05','348 289 290','36','26',data='QAvoid846521')
blocked={
2:'Need isolated signed-out fixture and synthetic credentials. Existing session must be preserved.',
3:'Registration writes an account.',
4:'Need isolated empty account.',
23:'Opening a conversation can update read receipts. No approved receipt writes.',
24:'Conversation entry may mark read.',
25:'Composer requires entering a conversation, with possible receipt writes.',
26:'Requires writable synthetic conversation and sticker send approval.',
27:'Audio capture permission and test media not approved.',
28:'Camera permission and synthetic capture fixture not approved.',
29:'Contact sharing and conversation entry not approved.',
30:'Poll testing requires a writable channel.',
31:'Vote changes persisted poll.',
32:'Needs authorized owned and peer message fixtures.',
33:'Forwarding sends an outbound message.',
34:'Thread may mark messages read. No thread fixture authorized.',
35:'Needs synthetic attachment and permission to download.',
36:'In-conversation member drawer requires receipt-safe channel.',
37:'Drawer entry via thread and notification read state not authorized.',
39:'Calling a second endpoint and permissions not approved.',
40:'No safe enabled destructive confirmation fixture.',
41:'Cannot alter network, issue announcements or induce interruptions.',
46:'Deletion prohibited.',
49:'Camera and file selection not approved.',
51:'Blocking changes relationship.',
52:'Reporting would create an external moderation record.',
54:'Sending an introduction is outside read-only scope.',
64:'Requires second consenting call client and microphone authorization.',
65:'Requires two test clients and media permissions.',
66:'Fault injection not approved.',
68:'Requires writable media and reply fixtures.',
70:'No signed-out fixture or failed-login authorization.'}
reviewed={x['screen'] for x in res if x['status'] in ['PASS','FAIL']}
for n in range(1,71):
 if num('SCREEN',n) in reviewed:continue
 status='BLOCKED';reason=blocked.get(n,'Entry not proven for installed build and supplied fixture.')
 if 55<=n<=63:status='NOT APPLICABLE';reason='Different native fallback or upstream-only UI. Embedded client positively observed. No normal entry established in this variant.'
 if n==53:status='REQUIREMENT CLARIFICATION';reason='Confirm whether this separate shared Discover experience is intended on mobile.'
 if n==69:status='NOT RUN';reason='Search opened and cancelled. No authorized message content used for result matching.'
 title=screens[num('SCREEN',n)]
 flow=next(x[2] for x in flows if x[0]==num('FLOW',n))
 src=next((D/'SCREENS').glob(num('SCREEN',n)+'-*.md')).read_text(encoding='utf8')
 refs=' '.join(x[0][-3:] for x in apis if x[0] in src)
 case(100+n,n,'Exercise '+title,flow,status,reason,api=refs,pri='P0' if n in [2,23] else 'P1',steps='Use isolated permitted fixture for '+title+'|'+flow+'|Check response, dismissal and state on return',pre=reason,basis='Provisional discovery journey. Confirm against product and backend contract before asserting.')
save()
for j,(n,what,expected,why,prio) in enumerate([
(1,'Cold launch, splash and initial load','One usable client surface without crash or duplicate session','Would require process termination on an active device.','P0'),
(1,'Attribute installed APK to EAS build and Metro revision','Artifact metadata and exact JS revision match the approved test release','Missing EAS build record and served bundle identity.','P0'),
(1,'Installation and upgrade','Retain intended session and user data across update','No approved upgrade artifact or install authorization.','P2'),
(19,'Logout, restore, expired token and account switching','Expired or cleared credentials cannot restore prior private content','Session mutations and second account restricted.','P0'),
(8,'Save profile changes and reopen','Valid changes persist once. Blank name and values beyond 60 are rejected or constrained.','Profile edits are writes.','P1'),
(10,'Role separation and membership changes','Server rejects unauthorized role changes, eligible actions persist once','Role changes and second account restricted.','P0'),
(11,'Accept or decline friend request','Only selected relationship changes after refresh','Mutating request actions prohibited.','P1'),
(12,'Friend lookup and duplicate invites','Search normalization and duplicate protection','Sending invite not approved.','P1'),
(47,'Introduction acceptance, decline and cancellation','No duplicate DM or accidental friendship','Requires two controlled users and write scope.','P1'),
(43,'Community validation, join and leave','Visibility, name and membership restrictions enforced','No write approval.','P1'),
(45,'Status duration and shared membership','Only allowed friends see unexpired synthetic updates','No changes or additional user.','P1'),
(21,'Rapid duplicate submission and persistence','One group created per intended submission','Writes outside scope.','P1'),
(67,'Server authorization on member actions','Admin and non-admin actions correctly distinguished','No independent role credentials or mutation approval.','P0'),
(17,'Permission denial, sound, OS delivery and recovery','Graceful refusal, no false success, delivery only after consent','Device settings changes and notification sends not approved.','P1'),
(15,'Theme changes and persistence','Both themes remain readable after reopening','Read-only scope excludes toggling stored preferences.','P2'),
(1,'Scheme and external link handling','Only intended target opens. Unsupported input rejected','No approved link fixture or external launch.','P2'),
(23,'Offline send, timeout and retry','Clear delivery status and no duplicate persisted message','Network changes and sends prohibited.','P0'),
(5,'Assistive technology, font scaling and motion settings','Reachable named controls without overlap or obscured focus','Changing accessibility or device settings not approved.','P2'),
(23,'Long list scroll, pagination and interrupted upload','No missing or repeated records, visible recovery','Requires long receipt-safe chat and approved upload.','P2'),
(1,'Direct API response, database and session isolation validation','Approved endpoints enforce authorization and avoid cross-account disclosure','No authorized direct target, database or peer session.','P0'),
(1,'Repeat startup and frame pacing measurements','Use agreed device budgets with native tracing','NOT RUN','P2'),
(5,'Story shortcut tap contract','Define expected action while upload is deferred','REQUIREMENT CLARIFICATION','P3'),
(5,'Tablet and alternate supported widths','No clipped navigation at supported sizes','No additional physical display available.','P2'),
(1,'Landscape layout on portrait-locked build','Orientation follows project portrait contract','NOT APPLICABLE','P3')
],201):
 status=why if why in ['NOT RUN','NOT APPLICABLE','REQUIREMENT CLARIFICATION'] else 'BLOCKED'
 case(j,n,what,expected,status,why,pri=prio,basis='User scope and platform conventions. No performance threshold specified.',pre='Isolated approved fixture and permissions for '+what)
save()
for j,r in enumerate(inputs):
 if any(r[0] in a['inputs'] and a['status']=='NOT APPLICABLE' for a in res):continue
 n=int(r[2].split(',')[0]);label=r[4][:58].replace('user@example.com','registration email');binding=r[5][:220].replace('user@example.com','email placeholder')
 isbool='Boolean' in binding or 'checkbox' in binding
 sel='select' in label.lower() or 'select' in binding.lower() or 'Visibility' in label
 file='file' in binding or 'Upload' in label
 variants='initial, enabled, disabled, toggled twice, restored after reopen' if isbool else 'valid type, cancel, rejected type, below/at/above documented size' if file else 'allowed options, default, cancel and invalid selection guard' if sel else 'empty, whitespace, valid Unicode, invalid format, documented boundaries ±1, normalization and duplicates where applicable'
 reason='Restricted to safe navigation. Isolated editing fixture and submission approval required.'
 status='BLOCKED'
 if n in [5,12,38,69] or r[0]=='INPUT-035':status='NOT RUN';reason='Extended field matrix not executed. See separate basic checks where available.'
 case(300+j,n,'Extended validation of '+r[0]+' '+label,'Respect documented constraints, explain invalid values and retain recoverable state. No duplicate effect.',status,reason,elements=r[1][-3:],ins=r[0][-3:],pri='P2',steps='Inspect initial focus, label, keyboard and masking|Exercise '+variants+'|Validate related fields and cancel|With separate approval submit and verify response and persistence',pre='Authorized fixture for field matrix',data=variants,basis='Field declaration '+r[3]+' '+binding+'. Unspecified limits require clarification.')
save()
statuses=['PASS','FAIL','BLOCKED','NOT RUN','NOT APPLICABLE','REQUIREMENT CLARIFICATION']
counts={s:sum(r['status']==s for r in res) for s in statuses}
done=[r for r in res if r['status'] in ['PASS','FAIL']]
app=len(res)-counts['NOT APPLICABLE']
def unique(k):return {x for r in done for x in r[k]}
metrics={'counts':counts,'total':len(res),'applicable':app,'executed':len(done),'coverage':round(100*len(done)/app,1),'pass_rate':round(100*counts['PASS']/len(done),1),'screens':len({r['screen'] for r in done}),'components':len(unique('components')),'flows':len(unique('workflows')),'inputs':len(unique('inputs')),'elements':len(unique('elements'))}
print(metrics)
assert len(set(r['id'] for r in res))==len(res)==len(inv)==sum(counts.values())
for r in res:
 assert r['screen'] in screens and all((Q/f).is_file() for f in r['evidence'])
 for k,source in [('components',list(rows('03','COMP'))),('elements',controls),('inputs',inputs),('apis',apis),('workflows',flows)]:
  assert set(r[k])<={a[0] for a in source},(r['id'],k)
 assert (r['status']=='FAIL')==bool(r['defects'])
(out/'metrics.json').write_text(json.dumps(metrics,indent=2))

