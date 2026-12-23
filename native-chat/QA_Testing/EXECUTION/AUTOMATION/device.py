from pathlib import Path
from datetime import datetime
import json,sys,subprocess as sp,xml.etree.ElementTree as ET,re,time,io
from PIL import Image,ImageDraw
Q=Path(__file__).resolve().parents[2]
D=Q/'DISCOVERY'
R='20261223-003701-IST'
ev=Q/'EVIDENCE'/R
for f in ['screenshots','logs']:(ev/f).mkdir(exist_ok=True,parents=True)
pkg='com.nativechat.app'
def now():return datetime.now().astimezone().isoformat(timespec='seconds')
def adb(*args):return sp.check_output(['adb',*args],timeout=16,stderr=sp.DEVNULL)
def shell(*args):return adb('shell',*args).decode(errors='replace')
def guard():
 if pkg+'/' not in next((x for x in shell('dumpsys','window').splitlines() if 'mCurrentFocus=' in x),''):raise RuntimeError('Target not focused')
labels='Chat|Messages|Your story|Discover|Open settings|Search conversations|Find conversations|Search chats|Direct Messages|All|Channels|More message filters|Communities|Circles|Requests|Open Messages|Open Friends|Open Communities|Open Circles|Open Requests|Friends|All Friends|Add Friends|Search people|Search by username|Toggle navigation sidebar|Your Profile|Settings|Conversation menu|Back from settings|Back to settings|Appearance|Chat & Messaging|Notifications & Sound|Privacy & Security|Account & System|Create channel|Start direct message|Search all messages|Edit my profile|My ID|Logout|Privacy|Switch to Light Mode|Switch to Dark Mode|Chat Font Sizing|Clock Time Format|Close Communities|Close Circles|Close Requests|Create Community|Create Circle|Scan or share QR|No circle updates yet.|No pending introductions.|New circle|Close create channel modal|Close direct message modal|Close search modal|Close search|Create Channel|Channel Name|Description|Cancel|Close|Close Privacy|Close My ID|Copy ID|Close Discover|Find your people|Add Friend|Request chat|Profile safety|Next profile|Introduction|NexChat|Continue|Name|Status Text|Presence Status|Upload profile photo|Search Communities|Search Circles|Search Requests|All Friends|Search|Close Search|Back|No matching conversations|No channels yet|No direct messages yet|No communities yet|No requests yet|No circle chats or updates yet|No friend requests|Create|New Circle|Save|Compact|Standard|Large|12h|24h|Toggle theme|Create channel modal|Search all messages...|Sign In|Sign Up|Development servers|Reload|Scan QR code|Close scanner|Close QR scanner|Scan QR|Voice & Calls|Test Notification Chime|Compact Message Density|Message Alert Chimes|Press Enter to Send|Share Online Status Dot|Send Read Receipts|Allow Direct Messages|Clear App Cache|Blocked users|Shared with you|Joined|Open to everyone|Message requests|Create community|New circle|Start a Chat|Close channel settings|Channel Settings|Members|General|Details|Manage members|View channel members|Notifications|Back to chats|Conversation options|Attach file|Send message|Poll|Document|Camera|Contact|Audio|New sticker|Voice message|Emoji|Photos & videos|Close poll modal|Poll question|Add option|Close sticker picker|Close contact modal|Create Poll|Start group chat|No members yet'.split('|')
def capture(name,action):
 guard()
 data=adb('exec-out','uiautomator','dump','/dev/tty')
 if b'</hierarchy>' not in data:raise RuntimeError('Hierarchy unavailable')
 root=ET.fromstring(data[data.index(b'<?xml'):data.index(b'</hierarchy>')+12])
 nodes=[]
 for a in root.iter('node'):
  if a.get('package')!=pkg:continue
  v=next((v for v in [a.get('text'),a.get('content-desc')] if v in labels or v.startswith('Filter by ') and v[10:] in labels),'')
  if not v and (a.get('text') or '').startswith('Manage '):v='Manage [group]'
  b=list(map(int,re.findall(r'-?\d+',a.get('bounds'))))
  nodes.append(dict(label=v or '[omitted]',role=a.get('class').split('.')[-1],bounds=b,**{k:a.get(k)=='true' for k in ['enabled','selected','checked','clickable','focused','scrollable']}))
 guard()
 if not nodes:raise RuntimeError('No app nodes')
 im=Image.open(io.BytesIO(adb('exec-out','screencap','-p'))).convert('RGB')
 safe=Image.new('RGB',im.size,(37,43,54))
 for n in nodes:
  x,y,u,v=n['bounds']
  if n['label'] in labels and n['label'] not in ['Edit my profile','Your Profile','General','Discover','Your story','Name','Status Text','Presence Status','Upload profile photo','Introduction'] and 0<x<u<=1080 and 95<y<v<2320 and v-y<230 and n['role']!='EditText':
   safe.paste(im.crop((x,y,u,v)),(x,y))
 p=ev/'logs'/(name+'.json')
 if p.exists():raise RuntimeError('Evidence already exists')
 safe.resize((540,1196)).save(ev/'screenshots'/(name+'.png'))
 p.write_text(json.dumps(dict(timestamp=now(),package=pkg,action=action,nodes=nodes),indent=1))
 print(name,', '.join(n['label']+('*' if n['checked'] or n['selected'] else '') for n in nodes if n['label']!='[omitted]'),flush=True)
 return nodes
def run(batch,seq):
 nodes=capture(batch+'00','Observe foreground')
 for i,step in enumerate(seq.split('|'),1):
  guard()
  if step=='back':shell('input','keyevent','4')
  elif step=='resume':
   shell('input','keyevent','3');time.sleep(1)
   result=shell('am','start','-W','-n',pkg+'/.MainActivity')
   step+=' '+','.join(x for x in result.splitlines() if x.startswith(('Status:','TotalTime:','WaitTime:','LaunchState:')))
  else:
   if step not in labels+['Manage [group]']:raise ValueError('Not in selector set')
   matches=[n for n in nodes if n['label']==step and n['enabled']]
   if not matches:raise RuntimeError('Missing '+step)
   n=next((n for n in matches if n['clickable']),matches[0])
   x,y,u,v=n['bounds'];a,b=(x+u)//2,(y+v)//2
   if not(0<a<1080 and 95<b<2320):raise RuntimeError('outside viewport')
   step+=f' tap {a},{b}'
   shell('input','tap',str(a),str(b))
  time.sleep(.7)
  nodes=capture(batch+str(i).zfill(2),step)
if __name__=='__main__':run(*sys.argv[1:])

