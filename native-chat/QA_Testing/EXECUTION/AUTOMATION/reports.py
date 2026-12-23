from device import *
from docx import Document
from docx.shared import Inches,Pt,RGBColor
from docx.oxml import OxmlElement as O
from docx.oxml.ns import qn
from docx.enum.text import WD_ALIGN_PARAGRAPH
from zipfile import ZipFile
out=Q/'BUG_REPORTS';out.mkdir(exist_ok=True)
metrics=json.loads((Q/'EXECUTION/metrics.json').read_text())
m=metrics
cases=json.loads((Q/'EXECUTION/TEST_RESULTS.json').read_text(encoding='utf8'))
navy='162D47';teal='086B70';muted='43596D'
def put(p,t,size=10.5,b=False,col=navy):
 r=p.add_run(t);r.font.name='Calibri';r.font.size=Pt(size);r.bold=b;r.font.color.rgb=RGBColor.from_string(col);return r
def line(t,sz=10.5,b=False,c=navy):
 p=doc.add_paragraph();put(p,t,sz,b,c);return p
def head(t):
 p=line(t,13,True,teal);p.paragraph_format.keep_with_next=True;p.paragraph_format.space_before=Pt(7)
def start(section,title):
 global doc
 doc=Document();sec=doc.sections[0];sec.page_width=Inches(8.27);sec.page_height=Inches(11.69)
 sec.left_margin=sec.right_margin=Inches(.78);sec.top_margin=Inches(.78);sec.bottom_margin=Inches(.76)
 sec.header_distance=sec.footer_distance=Inches(.37)
 s=doc.styles['Normal'];s.font.name='Calibri';s.font.size=Pt(10.5);s.paragraph_format.line_spacing=1.09;s.paragraph_format.space_after=Pt(4)
 doc.core_properties.author='Mobile QA';doc.core_properties.title=title
 put(sec.header.paragraphs[0],'NEXCHAT     /     ANDROID QA                                       '+section.upper(),9,True,teal)
 p=sec.footer.paragraphs[0];put(p,'RUN  '+R+'     •     DEVELOPMENT CLIENT                                      ',8.5,True,muted)
 field=O('w:fldSimple');field.set(qn('w:instr'),'PAGE');p._p.append(field)
 line(title,21,True)
def table(rows,widths):
 t=doc.add_table(rows=0,cols=len(widths));t.autofit=False
 for c,w in zip(t.columns,widths):c.width=Inches(w)
 for j,row in enumerate(rows):
  a=t.add_row();pr=a._tr.get_or_add_trPr();pr.append(O('w:cantSplit'))
  if j==0:pr.append(O('w:tblHeader'))
  for cell,w,txt in zip(a.cells,widths,row):
   cell.width=Inches(w);sh=O('w:shd');sh.set(qn('w:fill'),navy if not j else ('ECF3F5' if j%2 else 'F5F8FA'));cell._tc.get_or_add_tcPr().append(sh)
   p=cell.paragraphs[0];p.paragraph_format.space_before=Pt(3);p.paragraph_format.space_after=Pt(3)
   put(p,str(txt),10,not j or cell==a.cells[0],navy if j else 'FFFFFF')
def finish(name,required):
 f=out/(name+'.docx');doc.save(f)
 assert ZipFile(f).testzip() is None
 check=Document(f)
 txt=' '.join([p.text for p in check.paragraphs]+[c.text for t in check.tables for r in t.rows for c in r.cells])
 assert all(v in txt for v in required),name
 assert not re.search(r'Bearer\s+\S+|eyJ[\w-]{10,}|[\w.-]+@[\w.-]+\.\w+|[A-Za-z]:\\Users',txt)
 print(f.name,len(txt),len(check.inline_shapes))
env='NexChat 1.0.0 (1)  •  com.nativechat.app  •  CPH2717  •  Android 17 (API 37)'
source='Expo development client verified. EAS build ID, exact profile, served JS revision and live API origin unverified. Metro responded on port 8081. Synthetic session, read-only scope.'
start('Defect report   /   001','Android Back leaves Chat with filters open')
line('BUG-001     OPEN     /     MEDIUM SEVERITY     /     P1 HIGH PRIORITY',10.5,True,teal)
line(env);line('First observed 23 Dec 2026, 00:39 IST. '+source,9.5,False,muted)
head('Impact and classification')
line('A single Back press interrupts inbox navigation and returns the user to the Android launcher. Medium severity because Chat can be restored without signing in again. P1 because the standard dismissal action failed on all three attempts in a core view.')
head('Reproduction   •   3 of 3 on one device')
line('Precondition   Signed-in synthetic account at Chat, portrait 1080 × 2392, keyboard closed. No message content or credentials required.')
line('1.  Open Chat and confirm the Messages filter row is visible.\n2.  Tap More message filters. Verify Communities, Circles and Requests appear.\n3.  Press Android Back once (adb shell input keyevent 4). Inspect the foreground activity.')
table([['Expected','Observed'],['Dismiss only the menu and keep Chat visible, consistent with nested Back navigation and the mobile filter test.','The Android launcher became foreground. Reopening MainActivity returned to Chat. No crash established.']],[3.35,3.36])
head('Device evidence and workaround')
p=doc.add_paragraph()
for k in ['F01','J10']:
 im=Image.open(ev/'screenshots'/(k+'.png')).crop((24,323,516,653));buf=io.BytesIO();im.save(buf,format='PNG');buf.seek(0);p.add_run().add_picture(buf,width=Inches(2.03));put(p,'    ')
line('Left   F01 before Back.     Right   J10 after closing with a second chevron tap. Gray areas are redacted.',9,False,muted)
line('Foreground probe at 00:46:18 IST recorded “after_1s” = “launcher”. The launcher screen was excluded for privacy. Verified workaround: tap the chevron again (TC-047).',9.5)
line('../EVIDENCE/'+R+'/  •  logs/Fback.json, logs/back.log, logs/A01.json, logs/B01.json, screenshots/F01.png and screenshots/J10.png',9,False,muted)
doc.add_page_break()
head('Investigation and retest criteria')
line('Affected path   Chat → Messages → More message filters. SCREEN-005 / SCREEN-006, COMP-049, ELEMENT-311, FLOW-006. TC-004 failed. TC-005 confirmed warm recovery and TC-036 verified that Back from Settings stayed in the app.')
line('Root cause unconfirmed. The Android host forwards Back into the WebView. The filter listener should consume that event. The workspace fallback may instead receive it and request backgrounding. The launcher transition alone cannot tell which handler ran.')
line('Inspect src/components/MobileClient.jsx:39–43 and 61–62, mobile-web/Dock.jsx:219–240 and mobile-web/back.txt:19–31. Compare the live bundle with mobile-web/test.cjs:100–110. The local source snapshot is not proof of the JS loaded by this client.')
line('Recommended direction   Trace event ordering across native and WebView handlers. Ensure the topmost expanded control consumes a single Back action before root handling. Keep focus on the filter button when dismissed. No changes applied.')
line('Retest   Repeat at least three times from All and from an active secondary filter. Verify the same inbox and filter remain, the menu closes, and no background request is emitted. Compare system gesture and key navigation. Confirm Settings Back and ordinary root Back still work.')
head('Additional evidence')
line('Runs A and B lost target focus immediately after Back. Both foreground checks found the launcher. The third run recorded the transition explicitly after one second. Each warm recovery retained the signed-in workspace. No raw activity dump or unrelated app image was collected.')
line('Supporting paths relative to this report',10,True)
line('../EVIDENCE/'+R+'/logs/  •  F00.json, F01.json, F02.json, Gback.json, G02.json, J09.json, J10.json, preflight.json\n../EXECUTION/TEST_RESULTS.json  •  TC-004, TC-005, TC-036 and TC-047',9.5,False,muted)
finish('BUG-001_Android_Back_filters',['BUG-001','Expected','Observed','Root cause','Retest','TC-004','Fback.json','P1','3 of 3'])
start('Defect register','Consolidated bug report')
line(env,10,True,teal)
head('Executive summary')
line(f"One reproducible Android navigation defect affected {m['executed']} executed cases in this read-only session. The filter menu failed to consume Android Back in three attempts. Reopening the app restored Chat. No data loss or process crash was demonstrated.")
head('Severity register')
table([['Severity','Count','Status and reference'],['Critical',0,'None confirmed'],['High',0,'None confirmed'],['Medium',1,'BUG-001  •  OPEN  •  P1  •  TC-004'],['Low',0,'None confirmed']],[1.25,1,4.46])
head('BUG-001   /   Chat filter dismissal')
line('The launcher replaced Chat when the inbox filter menu was open and the tester pressed Back. The same key returned normally from Settings. Tapping the chevron twice opened and closed the menu. The interruption is recoverable but repeatable in a core workflow.')
line('Affected   SCREEN-005, SCREEN-006, FLOW-006 and the inbox filter step of FLOW-074. The downstream community journey was not tested end to end.')
line('Individual report   BUG-001_Android_Back_filters.docx',10,True)
line('Evidence   ../EVIDENCE/'+R+'/logs/Fback.json and ../EXECUTION/TEST_RESULTS.json',9.5,False,muted)
head('Build and environment')
line(source)
line('Android portrait, 1080 × 2392 at 480 dpi. Hardware key events injected through ADB. UIAutomator selectors and cropped, redacted device captures. One device only.')
head('Open blockers and retest order')
line('1.  Obtain the installed EAS artifact record and served JS identity. Reproduce Back with system gestures and keys. Retest the chevron and Settings controls after remediation.')
line('2.  Provide a disposable signed-out account, second peer, isolated role fixtures and approval for bounded writes. Verify login, messaging, permissions, data isolation and recovery.')
line('3.  Check device grants, calls, offline behavior, accessibility and repeat performance only with additional permission. No production or iOS inference.')
finish('CONSOLIDATED_BUG_REPORT',['Executive summary','BUG-001','Critical','Medium','TC-004','Open blockers','docx'])
start('Test execution','QA execution summary')
line('PARTIAL COVERAGE     /     RELEASE READINESS UNDETERMINED',10.5,True,teal)
line(env);line(source,10)
head('Scope and results')
line('23 Dec 2026 IST. Physical Android device, existing signed-in session. Native UIAutomator inspection, semantic labels with center taps, scoped logs and masked screenshots. No Expo Go, browser substitution, installation, source edits or business-data submissions.')
c=m['counts']
table([['Status','Count','Interpretation'],*[[k.title(),v,detail] for (k,v),detail in zip(c.items(),['Observed expected scoped outcome','TC-004, linked to BUG-001','Missing permission or fixture','Extended checks not performed','Alternate path or unsupported orientation','Story action and shared discovery entry'])]],[2.18,.8,3.73])
line(f"{m['total']} planned. Execution coverage {m['executed']} / {m['applicable']} = {m['coverage']}% excluding {c['NOT APPLICABLE']} not applicable. Pass rate {c['PASS']} / {m['executed']} = {m['pass_rate']}%.",10.5,True)
head('Traceability and observations')
line(f"Executed cases touched {m['screens']}/70 screen records, {m['components']}/76 component groups, {m['elements']}/480 control records, {m['inputs']}/65 input records and {m['flows']}/84 workflow records. A linked step does not establish full workflow or validation coverage.")
line('Checked filters, navigation, social panels, settings, privacy, profile, cancellation, group tabs, search and resume. Back with filters open left Chat in three of three trials. TC-047 verified the alternate dismissal. See CONSOLIDATED_BUG_REPORT.docx.')
line('Android am start -W reported one HOT resume at 71 ms and three WARM recoveries at 151, 137 and 116 ms. These measure activity start only. One process memory snapshot is in preflight.json. No cold-start, FPS or release-performance conclusions.')
head('What remains')
line('Authentication transitions, role enforcement, conversation reads with possible receipts, sends, moderation, uploads, camera, microphone, calls, notifications, network interruption, upgrades, scaling and assistive technology need controlled fixtures or permissions. No HTTP body, server role, database state or native push behavior was verified.')
line('Do not approve release from this run. First pin the artifact and retest BUG-001. Then execute the blocked P0 workflows against an isolated backend. Case evidence and limitations are recorded in ../EXECUTION/EXECUTION_CHECKPOINT.md.',10,True)
finish('QA_EXECUTION_SUMMARY',['Scope and results','Pass rate','Traceability','What remains','TC-004'])

