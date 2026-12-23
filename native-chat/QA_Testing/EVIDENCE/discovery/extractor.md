# Discovery extractor

Local source parsing only. The executable input is the fenced JavaScript below.

```js
const fs=require('fs'),path=require('path'),crypto=require('crypto'),parser=require('@babel/parser'),traverse=require('@babel/traverse').default;
const root='QA_Testing/',d=root+'DISCOVERY/',e=root+'EVIDENCE/discovery/';
for(const x of [d+'SCREENS',e])fs.mkdirSync(x,{recursive:true});
const read=p=>fs.readFileSync(p,'utf8').replace(/\r/g,''),write=(p,v)=>fs.writeFileSync(p,v+'\n'),doc=(n,v)=>write(d+n+'.md',v);
const id=(k,n)=>k+'-'+String(n).padStart(3,'0'),uniq=a=>[...new Set(a)],clean=v=>String(v??'').replace(/\s+/g,' ').replace(/\|/g,'&#124;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/https?:\/\/\S+/g,'[origin omitted]').trim();
const table=(h,r)=>[h,h.map(()=> '---'),...r].map(a=>'| '+a.map(clean).join(' | ')+' |').join('\n');
const C='../client/src/',B='../backend/',M='mobile-web/',N='src/';
let files={};for(let dir of [M,N,'app/',C+'components/',C+'context/',C+'services/',C+'utils/',B+'routes/',B+'middleware/']){
for(let f of fs.readdirSync(dir,{recursive:true}).sort()){
f=f.replaceAll('\\','/');if(!/\.(js|jsx|cjs|css)$/.test(f)||/Admin|admin|test.cjs/.test(f))continue;
if(dir===M&&f.includes('/'))continue;
files[dir+f]=read(dir+f)
}}
for(const f of [C+'App.jsx',C+'index.css',B+'server.js',B+'store.js',B+'socket.js',B+'social.js','App.js','index.js','mobile-web/back.txt','mobile-web/test.cjs'])files[f]=read(f);
const ref=(f,n)=>f+':'+n;
let alias={};for(let f in files){let k=path.basename(f).split('.')[0];if(f.startsWith(N))k='N'+k;if(f.startsWith('app/'))k='R'+k;if(f.startsWith(B))k='B'+k;alias[k]=f}
alias.App=C+'App.jsx';alias.api=C+'services/api.js';
const S=[],A=[],E=[],I=[],P=[],F=[],X=[];
const spec=`Launch and session|N_layout NMobileClient entry App AuthContext|Startup → native module gate → cached session or authentication. Back exits at root. Renderer loss remounts the WebView. Saved login errors use a native alert.|auth
Sign In|AuthModal AuthContext|Signed out → enter username and password → submit → home or inline error. Toggle to registration. Remember username does not store the password in the mobile transform.|auth
Sign Up|AuthModal AuthContext|Signed out → Sign up → complete account fields → register or correct validation. Toggle back to sign in.|auth
Welcome|Dock:147-210 Dock:29-122|Signed in with no active inbox content → Discover, profile or floating navigation. Loading precedes resolution. First pending introduction changes the home branch.|social channels
Chat and Messages|Dock:214-320 Dock:147-210 Dock:29-122|Home with channels, requests or circle data → search, story shortcuts, filter row or settings. Select a row to enter chat or social panel. Your story is a placeholder. Search and filters are local.|channels social
More message filters|Dock:214-256|Messages → chevron → Communities, Circles or Requests. Select, tap outside, Escape or back to dismiss. All, Direct Messages and Channels stay visible.|channels social
Floating navigation|Dock:29-122|Header menu on non-inbox pages opens draggable vertical navigation. Drag snaps to edge for this JS session. Bottom navigation in inbox and social panels is fixed. Select destination or dismiss.|social
Your Profile|Dock:321-362|Header avatar or Settings identity → edit name, status and photo → submit or return home. Check busy state and failed update retention.|auth upload
Find your people|Discover|Discover shortcut → view cards, swipe or skip, add friend or request chat. Safety options expose block/report. Exhaustion and retry depend on social response.|social friends reports
Friends / All Friends|Dock:363 Dock:29-122|Friends destination → list → Chat opens eligible DM, restricted rows show unavailable. Remove requires confirmation. Discover leaves this page.|friends channels
Friends / Requests|Dock:363|Friends → Requests → accept or decline incoming or inspect sent. These are separate from introductions. Switch tabs to leave.|friends
Friends / Add Friends|Dock:363|Friends → Add Friends → search by username → add result or revise empty query. Switch tabs to leave.|friends
Settings|Settings Dock:19-27|Three dots on Chat or Messages on empty home → identity, Nex ID and five categories. Avatar opens profile. Close or Android back returns to workspace.|social
Conversation menu|Settings|Settings → menu → start DM, create or manage a group, search messages. Outside tap or back dismisses.|channels messages
Appearance|Settings AppSettingsModal:25-175 AppSettingsModal:319-418|Settings → Appearance → switch theme, sizing, time and display options. Preferences update locally. Back to settings or close.|local
Chat & Messaging|Settings AppSettingsModal:25-175 AppSettingsModal:419-465|Settings → chat preferences → change switches. Return to settings and reopen to verify local persistence.|local
Notifications & Sound|Settings AppSettingsModal:25-175 AppSettingsModal:466-600|Settings → sound, notification and voice/video preferences. Test sound and permission handling require device approval. Browser notifications do not establish native push.|local
Privacy & Security|Settings AppSettingsModal:25-175 AppSettingsModal:601-666|Settings → privacy controls or Privacy link for social preferences. Close social dialog before leaving settings.|social
Account & System|Settings AppSettingsModal:25-175 AppSettingsModal:667-774|Settings → profile, ID or logout. Logout clears auth via session bridge. Account actions require synthetic identity.|auth social
Start direct message|StartDMModal|Conversation menu → choose eligible person → DM opens or error. Cancel returns to menu.|channels auth friends
Create channel|CreateChannelModal|Conversation menu → channel form → submit → selected channel. Cancel closes without saving.|channels auth friends
Manage channel|ChannelSettingsModal|Conversation menu → Manage group → load details. Owner/admin/member capabilities differ. Save, manage members or confirm restricted operations. Close to leave.|channels auth
Conversation|Conversation ChatHeader MessageList MessageInput MessageItem PollMessage ChatContext|Select channel ID → join, read history, compose, reply or inspect attachments. Header back returns home. Restricted or removed messages and empty history are separate states.|messages channels upload socket
Conversation options|Conversation ChatHeader|Conversation → header actions → members, notifications or search when eligible. Outside or back closes.|channels messages
Attach file|MessageInput:310-410|Composer plus → document, photos/videos, camera, audio, contact, poll, sticker, emoji or voice. File picker cancel and upload errors return to composer.|upload socket
Emoji and stickers|MessageInput:411-549|Attachment menu → emoji inserts into draft or sticker action sends. Dismiss picker to resume. Standalone emoji button hidden by mobile CSS.|socket
Voice recording|MessageInput:41-231 MessageInput:550-600|Attachment menu → voice → microphone permission → record and stop. Verify permission denial and interrupted upload on device.|upload socket
Camera|CameraModal|Attachment menu → Camera → allow capture, capture or dismiss. Test missing media devices and denial.|upload socket
Share contact|ContactModal|Attachment menu → Contact → select contact or close. Verify eligible users before sharing.|auth friends socket
Create poll|PollModal|Attachment menu → Poll → question and options → submit or close. Observe validation before attempting a synthetic send.|socket
Poll voting|PollMessage|Poll message → option → updated votes via realtime. Eligibility and result presentation depend on poll state.|socket
Message actions|MessageActions MessageItem|Long press message → quick reactions or available actions. Ownership and permissions gate actions. Dismiss or choose action. Verify restricted messages separately.|messages reports socket
Forward message|ForwardModal|Forward action → select destination → forward or cancel. Requires explicit synthetic write scope.|channels socket
Thread|ThreadDrawer MessageInput MessageList|Thread action → parent and replies → reply or close. Parent ID scopes history. Back dismisses thread.|messages upload socket
Media preview|MediaPreviewModal|Open supported attachment → preview or download → close. External HTTPS handling is delegated to host.|upload
Members|MemberDrawer|Group header → members → inspect eligible actions or close. Channel membership determines visibility.|channels friends
Notifications|NotificationDrawer|Header options → Notifications → inspect items and dismiss. No assumption of OS notification delivery.|socket
Search all messages|SearchModal|Conversation header or settings menu → query → select result or close. Verify empty and unavailable results.|messages channels
Voice and video calls|VideoCallModal CallContext|Eligible chat action or incoming signaling → ringing → accept or reject → in-call media controls → end. Requires two permitted accounts and media access.|socket
Confirmation|ConfirmModal|Conditional destructive confirmation → dismiss or confirm. Do not exercise destructive actions during discovery.|local
Connection and announcements|ConnectionBanner AnnouncementBanner SocketContext|Global overlays → connection changes or eligible announcement → dismiss or recover. Check reconnect without assuming offline queueing.|announcements socket
Communities|SocialHub:456-489 SocialHub:567-579 SocialHub:783 SocialPages|Dock → joined and public rooms → open, join, leave if non-owner, report or create. QR link opens identity panel.|social channels reports
Community editor|SocialHub:277-375 SocialHub:783|Communities create or circle Start group chat → name, visibility and people → submit or cancel. Successful entry selects channel.|social channels
Circles|SocialHub:580-630 SocialHub:783 SocialPages|Dock → personal circles and shared updates → edit, delete or start group chat. Empty updates state is distinct.|social
Circle editor|SocialHub:277-375 SocialHub:783|Create or edit → choose friends, status and duration → save or cancel. Shared status visibility depends on membership and expiry.|social
Delete circle|SocialHub:376-404 SocialHub:421-423 SocialHub:783|Circle delete → confirm or dismiss. Destructive, defer to approved fixtures.|social
Requests|SocialHub:631-669 SocialHub:783 SocialPages|Dock or introduction row → accept, decline or cancel according to direction. Incoming can be blocked or reported. Accepted request may enter DM.|social channels reports
My ID|SocialHub:670-693 SocialHub:783|Settings or QR shortcut → QR, username and handle → copy or manual selection on clipboard error. Close returns to origin.|social
Scan QR|SocialHub:39-130 SocialHub:670-693|My ID → camera or image file → decode and find identity. Invalid code or denied camera shows feedback. No automatic friendship.|social
Privacy|SocialHub:694-782 SocialHub:783|Settings privacy link → update discovery preferences or unblock. Check save errors, reload and blocked list.|social
Block user|SocialHub:376-404 SocialHub:412-420 SocialHub:783|Safety or request → review blocking implications → confirm or cancel. Verify relationship refresh only with test data.|social
Report|SocialHub:376-404 SocialHub:424-455 SocialHub:783|Safety or report action with target → category and description → submit or cancel. Never send a live moderation report in discovery.|reports
Social Discover|SocialHub:490-566 SocialHub:783|Conditional shared SocialHub view, distinct from mobile swipe Discover. Check QR result entry and missing normal tab navigation.|social friends
Introduction form|SocialHub:376-411 SocialHub:783|Shared social message choice → introduction → submit or dismiss. Mobile swipe page has its own composer.|social
Legacy route index|Nindex Rindex N_layout|Fallback only. Loading → replace /chat or /login based on stored token.|auth
Legacy login and registration|Nlogin Rlogin NAuthContext|Fallback /login → sign in or sign up. Missing details or email alert → correct or retry.|auth
Legacy channel list|Nchat Rchat NSidebar|Fallback /chat → redirect without token, loading without user, otherwise sidebar when no channel selected.|channels auth
Legacy panels|Nchat|Fallback status, channel creation or loaded-message search → Save or Close. Account and member details use native alerts.|auth channels
Legacy conversation|Nchat NChatHeader NMessageInput NMessageList NMessageItem NConfirmModal|Fallback channel ID → history and composer → back. Unknown channel can return to list.|channels messages socket
Legacy friends|Nchat NFriendsView|Fallback friends sentinel → choose friend to enter DM or return to list.|friends channels
Shared profile modal|ProfileModal|Source only. Mobile open-profile wiring uses workspace instead of desktop modal.|auth
Shared friends view|FriendsView|Shared channel sentinel friends. Normal mobile navigation uses the separate workspace Friends implementation.|friends
Removed sidebar|Sidebar UserProfilePanel|Source only. Build removes sidebar and backdrop. No mobile entry, distinct from legacy native list.|channels auth
Incoming call|VideoCallModal:120-210 CallContext|Incoming call signal → accept or decline. Media denial and peer departure require two clients.|socket
Call connecting and active|VideoCallModal:211 CallContext|Outgoing or accepted call → local/remote streams, audio/video controls, end and cleanup. Device-dependent.|socket
Social loading and errors|SocialHub:131-265 SocialHub:783|Opening panel → pending data, notice and retry or content. Back closes editor before panel.|social
Channel membership and roles|ChannelSettingsModal:500|Management member list → invite, remove, grant or revoke when permitted. Verify server rejection after role changes.|channels
Attachment preview and reply|MessageInput:231-309|Pending attachment chips or reply banner → remove or cancel or send. Return to composer on cancellation.|upload socket
Message search and results|SearchModal|Results state of search overlay, query dependent. Select result or dismiss. Empty or failed queries may be retried.|messages
Sign in errors and blocked access|AuthModal AuthContext|Authentication rejection → visible error or retained form. Check account restrictions on synthetic accounts only.|auth`;
const rows=spec.split('\n');
for(let [i,line] of rows.entries()){
let [name,parts,flow,areas]=line.split('|'),num=i+1;
let blocks=parts.split(' ').map(part=>{let [k,range='1']=part.split(':'),f=alias[k];if(!f)throw Error(k);let [a,b]=range.split('-').map(Number),len=files[f].split('\n').length;return {f,a,b:Math.min(b||len,len)}});
S.push({id:id('SCREEN',num),name,blocks,flow,areas:areas.split(' '),slug:name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),scope:num>=55&&num<=60?'Native fallback':num>=61&&num<=63?'Shared source only or alternate':num===1?'Host':'Mobile WebView'});
}
const mapAt=(f,l)=>S.filter(s=>s.blocks.some(b=>b.f===f&&b.a<=l&&l<=b.b)).map(s=>s.id);
const cut=(s,n=220)=>{s=clean(s);return s.length>n?s.slice(0,n)+'…':s};
const comp=(f,n,k)=>{const key=f+'#'+k;let c=P.find(v=>v.key===key);if(!c){c={id:id('COMP',P.length+1),key,f,l:n,k,at:[]};P.push(c)}return c};
let traces=[],states=[],events=[],fields=[];
for(const f of Object.keys(files).sort()){
let src=files[f];if(!f.endsWith('.jsx')&&!f.endsWith('.js')||f.includes('Admin')||f.startsWith(B))continue;
let ast=parser.parse(src,{sourceType:'unambiguous',plugins:['jsx']});
const code=n=>n?src.slice(n.start,n.end):'';
const owner=p=>{for(let q=p;q;q=q.parentPath){let t=q.node,k=t.id?.name||q.parentPath?.node?.id?.name;if(/Function/.test(t.type)&&k&&/^[A-Z]/.test(k))return comp(f,t.loc.start.line,k)}return comp(f,1,path.basename(f))};
traverse(ast,{
FunctionDeclaration(p){let t=p.node;if(/^[A-Z]/.test(t.id?.name||'')){let c=owner(p);c.at=uniq([...c.at,...S.filter(s=>s.blocks.some(b=>b.f===f&&b.b>=t.loc.start.line&&b.a<=t.loc.end.line)).map(s=>s.id)])}},
VariableDeclarator(p){let n=p.node;if(!n.init)return;let v=code(n.init);if(/^(React\.)?use(State|Reducer)\(/.test(v)||v.startsWith('[')&&v.length<1600&&/label|['"]/.test(v))states.push([ref(f,n.loc.start.line),code(n.id),cut(v,620)])},
JSXOpeningElement(p){
let n=p.node,l=n.loc.start.line,at=mapAt(f,l),tag=code(n.name);if(!at.length)return;
let c=owner(p);c.at=uniq([...c.at,...at]);let attrs=Object.fromEntries(n.attributes.filter(a=>a.name).map(a=>[a.name.name,code(a.value)||'true']));
let h=Object.keys(attrs).filter(k=>/^on(Click|Press|Submit|LongPress|Change|Touch|Pointer|Drag|Key|Select|Value|Toggle|Request|Open|Close|Scroll|EndReached|Capture|Message)/.test(k));
let input=/^(input|textarea|select|TextInput|Switch|Slider|Picker)$/.test(tag);
if(!input&&!h.length&&!/^(button|motion.button|Button|Touchable.*|Pressable|a|form|Link|video|audio)$/.test(tag))return;
let val=ks=>ks.split(' ').filter(k=>attrs[k]!=null).map(k=>k+'='+attrs[k]).join(' ');
let label=attrs['aria-label']||attrs.accessibilityLabel||attrs.title||attrs.placeholder||attrs.label||p.parentPath.node.children?.filter(t=>/JSXText|JSXExpressionContainer/.test(t.type)).map(code).join(' ').trim()||attrs.name||attrs.id||tag;
let guards=[];for(let q=p.parentPath;q&&!q.isFunctionDeclaration();q=q.parentPath){
let t=q.node;if(t.type==='LogicalExpression'&&t.operator==='&&')guards.push(cut(code(t.left),75));if(t.type==='ConditionalExpression')guards.push((q.get('alternate').node.start<=n.start?'!':'')+cut(code(t.test),65));
if(t.type==='CallExpression'&&code(t.callee).endsWith('.map'))guards.push('each '+cut(code(t.callee),135))}
let eid=id('ELEMENT',E.length+1),where=ref(f,l),handler=val(h.join(' '))||val('type href htmlFor controls')||'implicit or delegated';
let condition=[...guards,val('disabled hidden readOnly editable required aria-disabled aria-pressed aria-expanded')].filter(Boolean).join(' / ');
let row={id:eid,c:c.id,at,f,l,where,tag,label:cut(label,126),handler:cut(handler,390),condition:cut(condition,280)||'No explicit local guard identified'};
E.push(row);
if(input)I.push({...row,id:id('INPUT',I.length+1),eid,props:cut(val('type name placeholder value defaultValue checked defaultChecked required min max step pattern minLength maxLength maxFiles accept multiple autoComplete secureTextEntry keyboardType autoCapitalize multiline inputMode autoFocus'),420)||'implicit'});
},
CallExpression(p){let t=p.node,cal=code(t.callee),l=t.loc.start.line;
if(/(?:\.emit|\.on|\.off|\.once)$/.test(cal)&&t.arguments[0]?.type==='StringLiteral')events.push([ref(f,l),cal,code(t.arguments[0]),cut(code(t.arguments[1]),154)]);
if(/^(api\.|fetch$|post$|openSocial$|social$|.*Storage\.|SecureStore\.|router\.|.*getUserMedia$|.*requestPermission$|.*\.emit$)/.test(cal)&&!/admin/i.test(cal+code(t.arguments[0])))traces.push([ref(f,l),cut(code(t),220)]);
}});
}
const makeApi=(type,group,verb,route,f,l,body,auth)=>{
const lines=body.split('\n'),matches=re=>lines.flatMap((t,i)=>re.test(t)?[String(l+i)+' '+cut(t,154)]:[]).slice(0,14).join(' / ');
A.push({id:id('API',A.length+1),type,group,verb,route,f,l,auth,
request:matches(/req\.(params|query|body|file)|const .* = data|socket\.on\(|\.single\(/)||'No explicit fields found',
response:matches(/\.json\(|\.emit\(|callback\(|fail\(|res\.send\(/)||'See handler',
effect:matches(/store\.|await |\.save\(|\.create\(|\.update|\.delete|\.join\(|\.leave\(/)||'No direct write identified',
guards:matches(/if *\(|valid\(|\.trim\(|\.slice\(|catch *\(/)})};
for(const group of ['auth','channels','friends','messages','reports','social','upload','server','socket']){
let f=B+(['server','socket'].includes(group)?'':'routes/')+group+'.js',src=files[f];
let sock=group==='socket',hits=[...src.matchAll(sock?/^\s*socket\.on\(['"]([^'"]+)/gm:/^(?:router|expressApp)\.(get|put|post|delete|patch)\(['"]([^'"]+)/gm)];
hits.forEach((m,i)=>{
let body=src.slice(m.index,hits[i+1]?.index).trimEnd(),l=src.slice(0,m.index).split('\n').length;
let route=sock?m[1]:group==='server'?m[2]:('/api/'+group+m[2]).replace(/\/$/,'');
if(group==='server'&&!['/api/settings/public','/api/announcements'].includes(route))return;
if(sock&&m[1]==='error')return;
makeApi(sock?'Socket.IO':'HTTP',route==='/api/announcements'?'announcements':group,sock?'on':m[1].toUpperCase(),route,f,l,body,sock?'Handshake token':group==='server'?'Public':/authMiddleware/.test(body.split('\n')[0])||/router\.use\(authMiddleware/.test(src)?'Bearer':'No route guard found')
})}
for(let r of E.filter(x=>x.tag==='ToggleOption'))I.push({...r,id:id('INPUT',I.length+1),eid:r.id,props:'Boolean switch, checked binding in source. Local setting unless explicitly synced.'});
const routeIDs=s=>A.filter(a=>s.areas.includes(a.group)).map(a=>a.id);
for(let s of S)F.push({id:id('FLOW',F.length+1),screens:[s.id],flow:s.flow});
for(const [ns,flow] of [
['1 2 3 4 5 19','Cold launch → sign in or register → initial workspace → relaunch with saved session → logout. Retry invalid credentials without assuming session restoration.'],
['4 9 47 23 5','Discover → request → outgoing introduction → second account accepts → DM. Cancellation, rejection or blocking must not be treated as acceptance.'],
['12 11 10 23','Find user → send friend request → accept from peer → open DM or see unavailable. Friendship and introduction flows are independent.'],
['5 6 42 43 23 22 67','Filter → community → create or join → open group → inspect membership roles. Compare owner, admin, member and nonmember with test fixtures.'],
['44 45 5 46','Create circle → select friends and status → inspect shared updates and expiry. Delete only after separate approval.'],
['13 48 49 53','Open ID → scan permitted synthetic QR → inspect result. Handle camera refusal, invalid input and clipboard failure.'],
['23 25 28 68 35','Composer → capture or pick → upload → preview → send only when allowed → open media. Test cancellation and rejected file limits.'],
['23 25 30 31','Compose poll with trimmed question and at least two nonblank options, UI caps options at ten → send → peer votes → observe update.'],
['23 32 34 33','Message action → reply or thread → forward to permitted destination. Compare self, peer and restricted messages.'],
['23 24 39 64 65','DM call → second device accepts or declines → toggle media → end. Check interruption and refusal.'],
['13 14 20 21 23','Settings menu → start DM or create group → close settings and select conversation. Cancel leaves menu available.'],
['42 52 51 50','Report or block eligible target → verify privacy list → unblock. Do not write to real services.'],
['13 15 16 17 18 19','Edit each settings group → return → reopen → verify persisted controls separately from server preferences.'],
['23 41 5','Network interruption → watch connection indicator → reconnect and refresh inbox. No guarantee of queued delivery.']
])F.push({id:id('FLOW',F.length+1),screens:ns.split(' ').map(n=>id('SCREEN',+n)),flow});
const add=(n,f,l,label,action,guard='Shared template expansion')=>{
let ss=S[n-1],c=comp(alias[f],l,'Generated controls and options');c.at=uniq([...c.at,ss.id]);E.push({id:id('ELEMENT',E.length+1),c:c.id,at:[ss.id],where:ref(alias[f],l),tag:'option',label,handler:action,condition:guard})};
for(const x of ['All','Direct Messages','Channels','Communities','Circles','Requests'])add(6,'Dock',211,x,'Filter inbox rows. Last three reached through chevron.');
for(const x of ['Messages','Friends','Communities','Circles','Requests'])add(7,'Dock',14,x,'activate → workspace or social panel');
for(const x of ['Appearance','Chat & Messaging','Notifications & Sound','Privacy & Security','Account & System'])add(13,'Settings',10,x,'select → category body');
for(const x of ['Document','Photos & videos','Camera','Audio','Contact','Poll','New sticker','Emoji','Voice message'])add(25,'build',211,x,'Select attachment handler in MessageInput:358–390');
for(const x of ['Notifications','Voice call','Video call'])add(24,'build',233,x,'Open drawer or start call',x==='Notifications'?'Header menu':'Direct channel only');
for(const x of ['accept','decline','cancel'])add(47,'SocialHub',645,x,'post requests/:id/:action',x==='cancel'?'Outgoing':'Incoming');
for(const x of ['All Friends','Requests','Add Friends'])add(10,'Dock',415,x,'setTab and clear query');
let logRefs=[];
for(const [f,src] of Object.entries(files)){
if(f.endsWith('.css')||f.includes('test.cjs'))continue;
let lines=src.split('\n');
for(let i=0;i<lines.length;i++){
let t=lines[i];if(/password\s*[:=]\s*['"][^'"]+|secret\s*[:=]|process\.env|private.key|api_key|api_secret|mongodb|Bearer\s+[^$]|admin\//i.test(t))continue;
if(/(?:\.trim\(|\.slice\(|\.length\s*[<>]|if\s*\(.*(?:busy|loading|sending|disabled|error|locked|submit)|catch\s*\(|setError\(|setBusy\(|setLoading\(|Alert\.alert|\.preventDefault\(|role="(?:alert|status)"|\.filter\(Boolean|\.test\(|\.toLowerCase\(|\.toUpperCase\(|setNotice\(|loading\s*\?)/.test(t))logRefs.push([ref(f,i+1),cut(t,210)]);
if((f===B+'store.js'&&i<201||f===B+'social.js'&&i<10)&&t.trim())fields.push([ref(f,i+1),cut(t,250)]);
}}
const mapIDs=at=>at.map(a=>a.slice(7)).join(', ');
const th=['Element','Component','Screen suffixes','Source','Kind','Label or expression','Handler or visible action','Local conditions'];
const er=r=>[r.id,r.c,mapIDs(r.at),r.where,r.tag,r.label,r.handler,r.condition];
const ih=['Input','Element','Screen suffixes','Source','Label','Binding and constraints','Change or submit','Guard'];
const ir=r=>[r.id,r.eid,mapIDs(r.at),r.where,r.label,r.props,r.handler,r.condition];
doc('03_COMPONENT_AND_INPUT_INVENTORY',`# Controls and forms

All references are relative to the native-chat root. Screen suffix 001 means SCREEN-001. Source patterns count once per JSX declaration, with named option expansions counted separately. Dynamic users, rows, stickers, reactions and repeated options are parameterized. ID reuse denotes the same declaration. Structural buttons, enclosing forms, handlers and inputs can overlap. Component counts are named JSX owners and generated option groups, not DOM nodes. Screen mappings are candidate occurrences based on source blocks. Shared functions, conditions, removed upstream controls and alternate branches require the guards and mobile build overrides in 00 and 06. Absence of a captured guard is not proof of enablement.

## Component register

`+table(['Component','Owner','Definition','Screen suffixes'],P.filter(c=>c.at.length).map(c=>[c.id,c.k,ref(c.f,c.l),mapIDs(c.at)]))+'\n\n## Control register\n\n'+table(th,E.map(er))+'\n\n## Inputs\n\n'+table(ih,I.map(ir))+
'\n\n## Initial state and mapped options\n\n'+table(['Source','Binding','Initializer or option set'],states)+
'\n\n## Validation, transformations and submission evidence\n\nMatch bindings by file and enclosing function. Missing defaults, ranges, duplicate guards, custom controls and database bindings are unknown. Expressions show source behavior only. Cross-reference 04 by endpoint and model.\n\n'+table(['Source','Branch'],logRefs));
doc('04_API_AND_DATA_FLOW','# API and data flow\n\nServer declarations are source candidates, not proof of client use. API IDs count HTTP endpoints and server socket listeners once per method and pattern. Outbound events and client bindings appear below separately. The server mounts routers at ../backend/server.js:102–109. Client headers at ../client/src/services/api.js:12–21. Socket authentication at ../backend/socket.js:56–109. No requests made to the backend. Extracts include representative statements, not exhaustive schemas. Read the numbered handler for dynamic fields, status codes and indirect writes.\n\n'+table(['API','Protocol','Operation','Pattern','Source','Auth'],A.map(a=>[a.id,a.type,a.verb,a.route,ref(a.f,a.l),a.auth]))+
'\n\n## Request, response and persistence evidence\n\n'+A.map(a=>'### '+a.id+' '+a.verb+' '+a.route+'\n\n'+table(['Aspect','Line and source expression'],[['Input',a.request],['Responses and errors',a.response],['Guard and recovery',a.guards],['Service calls or changes',a.effect]])).join('\n\n')+
'\n\n## Client triggers, requests, storage and integrations\n\n'+table(['Source','Operation'],traces)+'\n\n## Event register\n\n'+table(['Source','Binding','Event','Payload or callback'],events)+'\n\n## Model evidence\n\n'+table(['Schema source','Field or constraint'],fields));
doc('05_WORKFLOWS','# Workflows\n\nSource-derived paths, not executed acceptance tests. First entries cover individual screen transitions. Multi-screen journeys follow. No separate product specification supplied. Check negative paths in the linked screen records and the validation register in 03.\n\n'+table(['Workflow','Screen IDs','Entry, action, result and alternatives'],F.map(f=>[f.id,f.screens.join(' → '),f.flow])));
// console.log(S.map(s=>s.id.slice(-3)+' '+s.name).join(', '));console.log(E.length,I.length,P.length,A.length,F.length);
const links=[
'auth username → User.username. Required on submit. Remember username is optional local state. Mobile login trims.',
'Registration email → User.email. Registration only, required. Server rejects missing credentials.',
'Password → auth password. Required. No password storage through mobile remember switch. Credential representation excluded.',
'Shared profile input. Inspect upstream binding. No verified mobile route.',
'statusText → User.statusText on shared profile only.',
'Local contact list filter after GET auth/users. Not persisted.',
'Custom contact name → contact message payload. Verify serialization.',
'Custom phone/email → contact payload. No native address-book access inferred.',
'Selected user → channel members. Check membership and role before mutation.',
'Selected file(s) → multipart upload → attachment metadata. Server ceiling 50 MiB and feature gate, upload.js:19–31.',
'Trimmed content → send-message.content → Message.content. Requires content or media. Draft cleared before send, MessageInput.jsx:99–121.',
'Trimmed question → poll message. Blank disallowed.',
'Trim and filter blank options. At least two valid choices. UI caps at ten.',
'Multiple-choice flag → poll data. Verify serialization in send-message.',
'Search by username. Shared alternate friends view.',
'Channel name → Channel.name. Owner/admin access depends on selected channel.',
'Channel description → Channel.description.',
'Picked ID → Channel.members. Excludes current members via availableUsers.',
'New channel name → Channel.name. Submitting flag guards create.',
'New channel description → Channel.description.',
'Image or camera → local QR decoding → identity lookup. No DB field.',
'Selected friends → members list for circle or community.',
'Draft name → circle name (40 server clean) or Channel.name. Verify editor mode.',
'Circle status → User.circles.status, server clean to 180.',
'Temporary boolean → expiration in 24 hours or null.',
'Community description → Channel.description. Server clean to 240.',
'Public or private → Channel.community. Non-public coerced private.',
'Introduction → MessageRequest.intro, schema maximum 400.',
'Reason → report category. Options in SocialHub.jsx:427–441.',
'Report details → description. Trace reports route to ModerationReport.',
'Preference switches → social/preferences. Inspect dynamic key in SocialHub.jsx:694–718.',
'Interests → social preferences. Verify normalization via social.js:145–157.',
'Optional city → matching preference. Blank disables nearby matching.',
'Panel query → social?q. Label rewritten per mobile tab.',
'Local forward destination search. Destination used only after selection.',
'Query → messages/search/all. Results require accessible conversations.',
'Swipe card introduction → social/requests intro, MessageRequest.intro.',
'Local case-insensitive trimmed match on names, preview, introduction and shared status.',
'Image → upload URL → draft.avatar → User.avatar on save.',
'Name → displayName. Required trimmed nonempty up to 60. User.displayName.',
'Optional Status Text → User.statusText. Mobile max 160.',
'Presence → User.status. online, away, dnd, offline. Also emits update-status.',
'Username → friends search. Not persisted as a profile field.',
'Panel-specific value → local search, channel name or statusText.',
'Native username → auth username. Check login.jsx validation.',
'Native registration email → auth email. Format checked before submission.',
'Native password → auth password. Masked entry.',
'Legacy composer → send-message. Verify separately from WebView.',
'Legacy friend search → user query.'
];
for(let [i,r] of I.entries())r.trace=links[i]||'Settings switch → local update callback. Verify persistence and downstream effect separately.';
fs.appendFileSync(d+'03_COMPONENT_AND_INPUT_INVENTORY.md','\n## Field destinations\n\n'+table(['ID','Field, validation and persistence'],I.map(r=>[r.id,r.trace]))+'\n');
let scopes=Object.values(P).filter(c=>c.at.length);
const sourceFiles=uniq([...Object.keys(files),'package.json','package-lock.json','app.json','eas.json','android/app/build.gradle','android/app/src/main/AndroidManifest.xml','mobile-web/client.generated.json']).sort();
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
write(e+'sources.md','# Source snapshot\n\nPaths relative to native-chat. These hashes identify inspected local files, not the installed binary. No environment files collected.\n\n'+table(['File','SHA-256','Lines'],sourceFiles.map(f=>[f,hash(f),files[f]?.split('\n').length||'binary or metadata'])));
const vars=uniq(Object.values(files).flatMap(t=>[...t.matchAll(/process\.env\.([A-Z_0-9]+)/g)].map(m=>m[1]))).filter(v=>!/ADMIN/.test(v)).sort();
const sha=hash('mobile-web/client.generated.json');
doc('00_PROJECT_AND_BUILD',`# NexChat mobile discovery · 23 December 2026 IST

**Source-confirmed.** Git HEAD ffb064d24c87ffb35fe531fc2989df24b4924be9 is the parent repository revision. Native-chat is untracked as a directory in that repository, and shared client files have local changes. It is not possible to identify the installed app by Git HEAD. See [initial status](../EVIDENCE/discovery/commands.md) and [content fingerprints](../EVIDENCE/discovery/sources.md).

| Property | Source or host observation |
|---|---|
| App | NexChat, slug native-chat, portrait, version 1.0.0, Android versionCode 1. Android package and configured iOS bundle com.nativechat.app. iOS build number unknown. app.json and android/app/build.gradle:92–96 |
| SDK | Expo ~58.1.4 installed 58.1.4, React Native 0.88.2, React 19.3.0, expo-router 58.1.1, expo-dev-client 58.0.23, WebView 14.0.1. package.json, package-lock.json, npm. No Bun lock. |
| Build intent | eas.json:6–19 development internal with developmentClient true. Preview internal APK and production APK are separate. No verified installed variant, EAS build ID, signing provenance, updates runtime or JS revision. No explicit runtimeVersion in app.json. |
| Entry | index.js:1 → expo-router/entry. app/{_layout,index,login,chat}.jsx re-export src/app files. src/app/_layout.jsx:11–33 switches on RNCWebViewModule. With it, MobileClient replaces the route Slot. Without it, fallback providers and Slot show /, /login and /chat. src/app/index.jsx:10–16 redirects. No dynamic filesystem routes identified. App.js is outside configured entry. |
| Mobile surface | src/components/MobileClient.jsx:10–87 loads mobile-web/client.generated.json SHA-256 ${sha}. mobile-web/entry.jsx mounts shared App with styles and bridge. mobile-web/build.cjs:33–240 rewrites shared components at generation time. The artifact exists, but source parity and the installed bundle are unknown. No rebuild. |
| Navigation | Workspace uses in-memory page state, activeChannelId, dialog state and dock. No native tab navigator in this path. mobile-web/back.txt orders overlays, thread and home before Android exit. Settings handles nested back. No desktop admin routes counted. |
| Links | nexchat and exp+native-chat declared in Android manifest:40–41. QR values use nexchat: plus handle in SocialHub.jsx:670–693. Scheme registration does not establish a deep link to a particular conversation. External HTTPS opens via Linking. |
| Plugins | expo-secure-store, expo-router, expo-audio, expo-status-bar, expo-splash-screen. Android native project present, ios directory absent. android/app/src/main/AndroidManifest.xml:1–18 includes network, camera, recording, notifications, audio, foreground playback, vibration, overlay and legacy storage declarations. iOS camera and microphone descriptions configured. Runtime grants unknown. |
| API environment | app.json extra API_URL and SOCKET_URL point to nexchat-backend-oez5.onrender.com. Both configured strings occur in the generated client. That does not establish which build or service a phone uses. No external service contacted. No mobile environment template or custom Metro config found at root. Existing sibling environment files not read. |
| Configuration | mobile-web/build.cjs:253–254 maps EXPO_PUBLIC_API_URL and EXPO_PUBLIC_SOCKET_URL to NEXT_PUBLIC_API_URL and NEXT_PUBLIC_SOCKET_URL, falling back to app extra. Local backend names below are references, not necessarily mandatory. No secret values captured. |
| Tests | npm run test:mobile → mobile-web/test.cjs uses mocked DOM, network and device bridge. Includes TEST_REDUCE, synthetic inbox, account, settings, discovery, gesture and messaging fixtures. Not executed. Backend test_social.js, test_friends.js and test_isolation.js are separate, not executed. No native device suite verified. |

Environment references by name only: ${vars.join(', ')}.

## Mobile overrides

Use build.cjs:49–69 for session and authentication replacements, 70–96 for SocialHub, 97–151 for modal selection, Settings and removal of the desktop sidebar, 152–239 for media, messages, attachments and conversation header. The mobile entry uses the generated artifact, not a live copy of sibling JSX. Mobile dock and Settings live in mobile-web/Dock.jsx and Settings.jsx. The source role gate is not a runtime guarantee. Backend membership and channel-owner checks remain relevant even when administrative badges are suppressed.
`);
const fileName=s=>s.id+'-'+s.slug+'.md';
const disposition=s=>s.scope.startsWith('Shared')?'Source only, normal entry unverified':'Source only, runtime blocked';
const route=s=>s.scope==='Native fallback'?(s.id.endsWith('055')?'/':s.id.endsWith('056')?'/login':'/chat'):(s.scope==='Host'?'Root':s.scope.startsWith('Shared')?'Alternate or removed': 'WebView → '+s.name);
doc('02_SCREEN_INDEX','# Screen index\n\nOne record per logical surface, overlay or separately testable conditional state. The title column includes descriptive names where there is no literal heading. Channels, users, messages, parent IDs, selected tabs and roles are parameters, not extra route instances. No runtime sightings.\n\n'+table(['ID','Surface','Layer','Access path','Status','Record'],S.map(s=>[s.id,s.name,s.scope,route(s),disposition(s),'[Open](SCREENS/'+fileName(s)+')'])));
for(let s of S){
let n=Number(s.id.slice(-3)),es=E.filter(r=>r.at.includes(s.id)),ins=I.filter(r=>r.at.includes(s.id)),cs=scopes.filter(c=>c.at.includes(s.id));
const inside=row=>s.blocks.some(b=>row[0].startsWith(b.f+':')&& +row[0].split(':').pop()>=b.a && +row[0].split(':').pop()<=b.b);
let access=[1,55].includes(n)?'Bootstrap, token state unresolved':[2,3,56,70].includes(n)?'Unauthenticated branch':'Signed-in branch. Eligibility also depends on the guards below.';
let integration=s.scope==='Native fallback'?'Native layout. Verify hardware back, keyboard avoidance, activity indicators, safe areas and native alerts independently.':'Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.';
let state=s.areas.includes('local')?'Inspect preference storage and document settings events.':s.areas.includes('socket')?'Session context and realtime updates. Recheck on reconnect. Do not infer queued writes.':'View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee.';
let actual=A.filter(a=>s.areas.includes(a.group));
let title=s.name;
doc('SCREENS/'+fileName(s).slice(0,-3),'# '+s.id+' · '+title+'\n\n'+disposition(s)+' · '+s.scope+' · Android target, iOS not exercised.\n\n**Path** '+route(s)+'\n\n**Access** '+access+'\n\n**Entry, behavior and exit** '+s.flow+'\n\n**Evidence** '+s.blocks.map(b=>b.f+':'+b.a+'–'+b.b).join(', ')+'. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).\n\n**Workflows** '+F.filter(f=>f.screens.includes(s.id)).map(f=>f.id).join(', ')+' · [journeys](../05_WORKFLOWS.md)\n\n## Components and controls\n\n'+(cs.map(c=>c.id+' '+c.k).join(', ')||'Host or conditional container. See source references.')+'\n\n'+(es.length?table(th,es.map(er)):'No independently bound JSX controls isolated. Check parent handlers.')+'\n\nEach source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).\n\n## Inputs, defaults and forms\n\n'+(ins.length?table([...ih,'Payload and storage'],ins.map(r=>[...ir(r),r.trace])):'No explicit input declaration mapped here. Nested surfaces have separate records.')+'\n\n'+table(['Source','State','Default or options'],states.filter(inside))+'\n\n## Loading, errors, validation and duplicate protection\n\n'+state+' Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.\n\n'+table(['Source','Source branch'],logRefs.filter(inside))+'\n\n## Integration evidence\n\n'+integration+'\n\n'+table(['Trigger location','Call or event'],traces.filter(inside))+'\n\n[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. '+actual.map(a=>a.id).join(', ')+'\n\nRuntime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).');
}
doc('01_TEST_ENVIRONMENT',`# Test environment

**Host-confirmed** Windows 10.0.26300 from ADB, PowerShell, Node 26.13.0, npm command available, Java and EAS on PATH. Android SDK platform-tools 37.0.1, ADB 1.0.41. Emulator CLI returned no configured AVD. No Maestro, Appium or xcrun on PATH. iOS execution not applicable on this Windows host. No installs, emulator starts or new servers.

**Metro** HTTP 200 on localhost:8081/status. Project-root header matches native-chat. Listener on :: port 8081, PID 7788 at recheck. Already running, so no start, restart or reverse mapping applied. mobile-web/README.md:8–15 documents development-client entry. Server availability does not prove device reachability, active bundle contents or dev-client identity.

**Android blocked** One USB transport initially unauthorized. User confirmed debugging enabled and approved launch using test data, with no authorization prompt received. Model, OS, SDK, package manager and reverse inspection were rejected by ADB. One conditional adb reconnect offline attempted against the sole unauthorized transport. Subsequent device lists empty and get-state returned no devices/emulators. Device identifier masked. No device launch, screenshots, UI dumps, session inspection, logs or network observations. No package, version, signing or EAS metadata verified.

**Resume** Reconnect unlocked Android using a data-capable cable. Accept only the trusted host fingerprint. Check adb devices -l for device, then inspect OS and package version, flags and launcher. Correlate with an authorized EAS build record or artifact fingerprint. A debug flag alone cannot establish EAS provenance. Confirm test backend and account before opening. Use the existing Metro and suitable USB reverse or LAN only after device access. No need to reset data or revoke existing authorizations.

[Command evidence](../EVIDENCE/discovery/commands.md) · [Source fingerprints](../EVIDENCE/discovery/sources.md)
`);
doc('06_DISCOVERY_GAPS',`# Limits and follow-up

- **Blocked** Android authorization and subsequent transport loss. No proof of device model, installed package, EAS build, current native modules, runtime, Metro route, app states, grants or connectivity. No actual mismatch established. This is an environment issue, not an app defect.
- **Unknown** The hosted URL is a configured fallback, not evidence of test isolation. User authorized launch with test data. No credentials collected, network calls to that service made or database records accessed. Confirm fixture scope, two peers, restricted and owner/admin/member roles before testing. No outbound communication or destructive actions.
- **Source-only** Generated HTML is the runtime input. Mobile transformations remove or replace upstream navigation, auth persistence, some standalone controls and desktop components. Raw JSX rows include hidden, replaced and unreachable sources. Conditional branches and combined controllers may over-associate controls with screens. Components here count control owners and named source functions, not every visual primitive. Named options are expanded selectively. Dynamic template rows, native OS dialogs, third-party emoji controls, accessibility names, event payloads and DB bindings need device or handler reconciliation. Absence is not proof of missing functionality.
- **Source discrepancies to examine** The native fallback still has a sidebar while the WebView uses Settings. Older builds can diverge by design. The source contains chat voice/emoji controls hidden in mobile CSS with actions supplied in the plus menu. Browser notifications, WebRTC, file chooser, camera QR, external links and SecureStore persistence need native verification. No native push route established. Source checks cannot establish smoothness, accessibility, OS interruption handling or backend delivery.
- **Data** Endpoint groups in screen records are lookup sets, not exact call graphs. Follow direct triggers and context functions before assertions. Short extracts are capped and selected from larger handlers. Some responses, option lists, auth middleware behavior, custom input limits, duplicate protections and model mapping remain unresolved. Server route presence does not prove mobile use. No requirement baseline beyond the supplied discovery scope. No standalone website, SEO, administrative dashboard or infrastructure testing.
- **Incidental defects** None confirmed by runtime. No full tests, lint, typecheck, source edits, installs, builds, deployments, schema changes, restarts or app-data resets. Phase 02 formal bug reports must be genuine Word .docx files. None created in this phase.
`);
const counts=[S.length,scopes.length,E.length,I.length,A.length,F.length];
doc('99_DISCOVERY_SUMMARY',`# Discovery handover · NexChat

**Phase 02 real-device execution is blocked.** No mobile screen or API response was observed. Static planning can proceed. Windows host, Android ADB 37.0.1, USB unauthorized then absent. Metro running for native-chat on port 8081. iOS is not executable here.

Source target com.nativechat.app 1.0.0 (Android code 1), Expo 58.1.4, React Native 0.88.2, internal EAS development profile. Actual installed package, device identity, OS, profile, EAS ID, native version and JS pairing unknown. Git ffb064d24c87ffb35fe531fc2989df24b4924be9 does not identify this untracked workspace. Generated HTML container SHA-256 ${sha}. Configured host nexchat-backend-oez5.onrender.com. No service exercised.

${table(['Entity','Records'],['Screen and conditional state records','Component owners and groups','Control declarations and named options','Inputs including settings switches','API patterns ('+A.filter(a=>a.type==='HTTP').length+' HTTP and '+A.filter(a=>a.type!=='HTTP').length+' socket)','Workflow records'].map((x,i)=>[x,counts[i]]))}

All ${S.length} records are source only, including fallback and excluded branches. Zero runtime-confirmed screens and zero confirmed app defects. Counts refer to indexed source entities, not visible instances or completed tests.

## Recommended order after authorization

1. Re-establish device trust, identify package and EAS artifact, verify test service and synthetic fixtures, then check launch, session and active renderer.
2. Exercise authentication, first-use home, inbox, search, navigation, settings, account restoration and back behavior.
3. Use isolated peers for friendship, introductions, channel management, role permissions, circles and communities.
4. Exercise chat delivery, threads, receipts, polls, reactions, media, calls and reconnect with explicit permission for test writes.
5. Verify privacy, accessibility, reduced motion, permission denial, background restore and logout. Isolate destructive paths for separate approval.

[Build](00_PROJECT_AND_BUILD.md) · [Environment](01_TEST_ENVIRONMENT.md) · [Screen index](02_SCREEN_INDEX.md) · [Components and fields](03_COMPONENT_AND_INPUT_INVENTORY.md) · [APIs](04_API_AND_DATA_FLOW.md) · [Journeys](05_WORKFLOWS.md) · [Gaps](06_DISCOVERY_GAPS.md) · [Evidence](../EVIDENCE/discovery/commands.md)
`);
console.log(counts);

```
