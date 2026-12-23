# Discovery command ledger

Windows PowerShell from native-chat. Commands shown verbatim, outcomes summarized. Exit codes are for the whole shell batch, not each subcommand. Long output omitted. No secrets, raw device identifiers or package data copied. File writes were confined to QA_Testing. Source extraction and verification used Node with the existing parser, not an app build or test run.

## Opening status and runtime evidence

```text
 M ../client/package-lock.json
 M ../client/package.json
 M ../client/src/App.jsx
 M ../client/src/app/admin/page.jsx
 M ../client/src/app/layout.js
 M ../client/src/components/Admin/AdminSidebar.jsx
 M ../client/src/components/Admin/AdminStates.jsx
 M ../client/src/components/Admin/modals/AppealsModal.jsx
 M ../client/src/components/Admin/views/AnalyticsView.jsx
 M ../client/src/components/Admin/views/AnnouncementsView.jsx
 M ../client/src/components/Admin/views/AuditLogsView.jsx
 M ../client/src/components/Admin/views/ChannelDetailsDrawer.jsx
 M ../client/src/components/Admin/views/ChannelsView.jsx
 M ../client/src/components/Admin/views/ModerationView.jsx
 M ../client/src/components/Admin/views/OverviewView.jsx
 M ../client/src/components/Admin/views/ReportDetailsDrawer.jsx
 M ../client/src/components/Admin/views/SettingsView.jsx
 M ../client/src/components/Admin/views/StorageView.jsx
 M ../client/src/components/Admin/views/SystemHealthView.jsx
 M ../client/src/components/Admin/views/UserDetailsDrawer.jsx
 M ../client/src/components/Admin/views/UsersView.jsx
 M ../client/src/components/Auth/AuthModal.jsx
 M ../client/src/components/Auth/ProfileModal.jsx
 M ../client/src/components/Chat/MemberDrawer.jsx
 M ../client/src/components/Chat/MessageInput.jsx
 M ../client/src/components/Chat/MessageItem.jsx
 M ../client/src/components/Chat/PollMessage.jsx
 M ../client/src/components/Friends/FriendsView.jsx
 M ../client/src/components/Sidebar/ChannelSettingsModal.jsx
 M ../client/src/components/Sidebar/Sidebar.jsx
 M ../client/src/components/Sidebar/StartDMModal.jsx
 M ../client/src/components/Sidebar/UserProfilePanel.jsx
 M ../client/src/components/UI/AnnouncementBanner.jsx
 M ../client/src/components/UI/AppSettingsModal.jsx
 M ../client/src/components/UI/MediaPreviewModal.jsx
 M ../client/src/index.css
 M ../client/src/services/api.js
?? ../.easignore
?? ../NEXCHAT_UI_REVIEW.md
?? ../client/public/nexchat-indigo.png
?? ../client/src/components/Social/
?? ./
ffb064d24c87ffb35fe531fc2989df24b4924be9
.claude
.expo
android
app
assets
mobile-web
node_modules
src
.easignore
.gitignore
AGENTS.md
App.js
app.json
eas.json
eslint.config.js
index.js
LICENSE
package-lock.json
package.json

List of devices attached
[device] unauthorized transport_id:1

Name         Version  
----         -------  
adb.exe      0.0.0.0  
emulator.exe 0.0.0.0  
node.exe     26.13.0.0
npm.cmd      0.0.0.0  
java.exe     26.0.2.0 
eas.ps1               
                      
HTTP/1.1 200 OK
X-Content-Type-Options: nosniff
Surrogate-Control: no-store
Cache-Control: no-store, no-cache, must-revalidate, proxy-revalidate
Pragma: no-cache
Expires: 0
X-React-Native-Project-Root: [home]%5CDesktop%5Crealtime_chat%5Cnative-chat
Date: Tue, 22 Dec 2026 18:49:49 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

packager-status:running.agents
middleware
node_modules
public
routes
scripts
.env
package-lock.json
package.json
server.js
skills-lock.json
social.js
socket.js
store.js
test_admin_auth.js
test_friends.js
test_isolation.js
test_part2_admin.js
test_part3_moderation.js
test_part4_analytics_health.js
test_part5_announcements_settings_storage.js
test_part6_audit_security_qa.js
test_social.js



```

## Batch 1

```powershell
git status --short --untracked-files=normal; git rev-parse HEAD; Get-ChildItem -Force -Name; Get-Command adb,emulator,maestro,appium,xcrun,node,npm.cmd,java,eas -ErrorAction SilentlyContinue | Select-Object Name,Version; adb devices -l; Get-NetTCPConnection -State Listen -LocalPort 8081 -ErrorAction SilentlyContinue | Select-Object LocalAddress,OwningProcess; curl.exe -sS -i --max-time 4 http://localhost:8081/status; Get-ChildItem ../backend -Name
```

Exit 0. Initial parent status below. Android unauthorized. Metro running. No discovered iOS tool on PATH.

## Batch 2

```powershell
node -e "const p=require('./package.json'),a=require('./app.json').expo;console.log(p.main,p.scripts, Object.keys(p.dependencies).map(k=>k+' '+p.dependencies[k]).join(', '));console.log(JSON.stringify({...a,extra:Object.keys(a.extra||{}),plugins:a.plugins.map(v=>typeof v==='string'?v:v[0])}))"; Get-Content eas.json; emulator -list-avds; adb version; Get-ChildItem -Recurse app,src -File | ForEach-Object {$_.FullName.Split('native-chat\')[-1]}; rg -n 'applicationId|versionCode|versionName|debuggableVariants' android/app/build.gradle; rg -n 'uses-permission|scheme|android:name=".Main' android/app/src/main/AndroidManifest.xml; Get-ChildItem android/app/build/outputs/apk -Recurse -Filter *.apk -ErrorAction SilentlyContinue | Select-Object Name,Length; Get-ChildItem ../client/src/components -Directory -Name; Get-ChildItem ../backend/routes -Name; node -e "for(const k of ['@babel/parser','@babel/traverse'])console.log(require.resolve(k))"
```

Exit 0. Expo configuration and package details captured. One PowerShell quoting issue broadened a search and truncated output. Targeted manifest check follows. No AVD listed.

## Batch 3

```powershell
rg --files app src ../client/src/components ../client/src/context -g '!**/Admin/**' | Sort-Object; Get-Content android/app/src/main/AndroidManifest.xml | Select-String 'uses-permission|scheme|activity '; rg -n 'host|https|process.env|Storage|SecureStore|WebView|permission|Error' src/components/MobileClient.* mobile-web/build.cjs ../client/src/services/api.js -M 115 | Select-Object -First 54; adb devices -l; Get-ChildItem android/app/build/outputs/apk -Recurse -Filter *.apk -ErrorAction SilentlyContinue | Select-Object Name,Length
```

Exit 1. Source and manifest listing. No local APK returned, output truncated.

## Batch 4

```powershell
Get-Content app/_layout.jsx,src/app/index.jsx; rg -n 'function |return |permission|SecureStore|source=|BackHandler' src/components/MobileClient.jsx -M 118; rg -n 'function |case |kind ===' ../client/src/components/Social/SocialHub.jsx -M 98; rg -n 'app.use\(.*/api|socket|mongoose' ../backend/server.js -M 105 | Select-Object -First 28; rg -n 'const .*Schema|mongoose.model' ../backend/store.js -M 100 | Select-Object -First 27; node -e "const a=require('./app.json').expo;for(const k of ['API_URL','SOCKET_URL']) console.log(k,new URL(a.extra[k]).hostname,require('./mobile-web/client.generated.json').html.includes(a.extra[k]));for(const k of ['expo','react-native','expo-dev-client','expo-router','react-native-webview'])console.log(k,require('./node_modules/'+k+'/package.json').version)"; rg -n 'scheme=' android/app/src/main/AndroidManifest.xml; adb shell getprop ro.product.model; adb shell pm path com.nativechat.app
```

Exit 1. Router, database and session evidence. ADB package and model read denied.

## Batch 5

```powershell
Get-Content src/components/MobileClient.jsx | Select-Object -Index ((9..22)+(45..90)); rg -n 'routes/|/api' ../backend/server.js -M 115; rg -n 'router\.(get|put|post|delete|patch)' ../backend/routes -g '!admin.js' -M 105 | ForEach-Object {($_ -split ',')[0]} ; rg -n 'function |case ' mobile-web/Dock.jsx; rg -n 'function |=> \(' ../client/src/components/Chat/MessageInput.jsx -M 85 | Select-Object -First 24; adb devices -l
```

Exit 0. Host bridge and backend handler listing. Device unauthorized.

## Batch 6

```powershell
rg -n 'label:|title=|aria-label=|placeholder=|Modal|Picker' ../client/src/components/Chat/MessageInput.jsx -M 140 | Select-Object -First 50; rg -n 'label:|title=|aria-label=|placeholder=' ../client/src/components/Chat/MessageItem.jsx -M 125 | Select-Object -Last 30; rg -n 'case |replace\(s,' mobile-web/build.cjs -M 105 | Select-Object -First 42; rg -n 'function |const .* = async' ../client/src/services/api.js -M 100 | Select-Object -Last 22; Get-Content app/chat.jsx,app/index.jsx,app/login.jsx; Get-ChildItem ../backend,../client,. -Name -Filter '.env*'
```

Exit 0. Attachment actions, app aliases and environment file names. Environment files not opened.

## Batch 7

```powershell
rg -n 'function |appeal|reset|forgot|isLogin|isRegister' ../client/src/components/Auth/AuthModal.jsx -M 100 | Select-Object -First 25; rg -n 'function |const .* = async|return \(' ../client/src/components/Sidebar/ChannelSettingsModal.jsx -M 95 | Select-Object -First 30; rg -n 'socket.on\(' ../backend/socket.js -M 109 | Select-Object -First 46; Get-Content mobile-web/build.cjs | Select-Object -Index ((49..64)+(209..222)); Get-Content ../backend/routes/social.js -First 19; rg -n 'status|localStorage|SecureStore' ../client/src/context/AuthContext.jsx -M 116 | Select-Object -First 15; adb devices -l
```

Exit 0. Authentication, socket and build overrides. Unauthorized.

## Batch 8

```powershell
adb devices -l; adb shell getprop ro.product.model; adb shell getprop ro.build.version.release; adb shell getprop ro.build.version.sdk; adb shell dumpsys package com.nativechat.app | Select-String 'versionName=|versionCode=|DEBUGGABLE|DevLauncher|firstInstallTime|lastUpdateTime|installerPackageName|MainActivity' | Select-Object -First 13; adb reverse --list; adb shell pm path com.nativechat.app
```

Exit 1. User approved safe test launch. All device shell commands rejected by ADB.

## Batch 9

```powershell
adb devices -l; adb get-state; Get-Command adb -All | Select-Object Source; Get-Process adb -ErrorAction SilentlyContinue | Select-Object Id,Path; Test-Path "$HOME\.android\adbkey"; Get-Content ../client/src/components/Social/SocialHub.jsx | Select-Object -Index (648..689); rg -n 'get\(|post\(|authMiddleware|router.use' ../backend/routes/auth.js ../backend/routes/social.js -M 95 | Select-Object -First 23; rg -n 'button|onClick' mobile-web/Conversation.jsx -M 110 | Select-Object -Last 13
```

Exit 0. One ADB command on PATH. Host key exists, contents not collected. Still unauthorized.

## Batch 10

```powershell
adb help | Select-String 'reconnect'; adb devices -l; rg -n 'title=|aria-label=|type=|onClick=' ../client/src/components/Chat/VideoCallModal.jsx -M 102 | Select-Object -First 15; rg -n 'show\(|case |onClick=|<Scanner' ../client/src/components/Social/SocialHub.jsx -M 95 | Select-Object -Last 24; rg -n 'className|onClick|aria-label' mobile-web/build.cjs -M 128 | Select-Object -Last 15
```

Exit 0. Reconnect syntax and relevant control source. Sole transport unauthorized.

## Batch 11

```powershell
$devices=@(adb devices | Select-String '\s(device|offline|unauthorized)$'); if($devices.Count -eq 1 -and $devices[0].Line.EndsWith('unauthorized')){adb reconnect offline; Start-Sleep -Seconds 3}; adb devices -l
```

Exit 0. Host requested reconnect of the sole unauthorized transport. No devices returned. No daemon restart.

## Batch 12

```powershell
adb devices -l; adb get-state; Get-ChildItem -Path src,app,mobile-web -Filter '*.test.*' -Recurse -Name; rg -n 'Auth|token|permission' ../backend/routes/upload.js -M 114; Get-Content ../client/src/services/api.js | Select-Object -Index (14..41); Get-Content ../backend/social.js -First 15; Get-Content mobile-web/build.cjs | Select-Object -Index (221..237); Get-Content ../client/src/components/Chat/PollModal.jsx | Select-String 'length|placeholder|disabled' | Select-Object -First 12
```

Exit 0. No devices. Local mobile fixtures and call sources inspected.

## Batch 13

```powershell
Get-Content ../backend/routes/upload.js -First 31; rg -n 'socket|auth' ../backend/socket.js -M 108 | Select-Object -First 15; Get-Content ../client/src/components/Auth/AuthModal.jsx | Select-Object -Index (14..44); adb devices -l; Get-PnpDevice -PresentOnly | Where-Object {$_.FriendlyName -match 'ADB|Android'} | Select-Object Status,Class,FriendlyName; Get-ChildItem -Name QA_Testing -ErrorAction SilentlyContinue
```

Exit 1. Upload, signaling and credentials control source. No device returned. PnP produced no matching result in captured output.

## Batch 14

```powershell
adb devices -l; Get-Process -Name adb -ErrorAction SilentlyContinue | Select-Object Id,ProcessName; node -e "const fs=require('fs');for(const n of ['03_COMPONENT_AND_INPUT_INVENTORY','04_API_AND_DATA_FLOW']){let t=fs.readFileSync('QA_Testing/DISCOVERY/'+n+'.md','utf8');console.log(n,t.length,'sensitive literal patterns', (t.match(/(?:password|secret|api_key|token)\s*[:=]\s*['\x22][^'\x22]{5,}|eyJ[a-zA-Z0-9_-]{15,}|mongodb:\/\//ig)||[]).length); if(n.startsWith('04'))console.log(t.split('\n').filter(l=>l.startsWith('| API-')&&l.includes('No route guard')).map(l=>l.split('|')[4]))}"; rg -n 'function |\.length|socket\.emit|\.test\(' ../backend/routes/auth.js -M 128 | Select-Object -First 20; rg -n 'const |=>' ../client/src/components/Chat/MessageInput.jsx -M 115 | Select-Object -Index (20..46); rg -n 'useState|default|disabled|length|placeholder' ../client/src/components/Sidebar/CreateChannelModal.jsx -M 135 | Select-Object -First 21; git status --short -- .
```

Exit 0. Source extraction first pass. Checked sensitive literal patterns in 03 and 04, no matches. No ADB device.

## Batch 15

```powershell
Get-Content QA_Testing/DISCOVERY/03_COMPONENT_AND_INPUT_INVENTORY.md | Where-Object {$_ -match '^\| INPUT-'} | ForEach-Object { $c=$_ -split '\|'; "$($c[1]) $($c[4]) $($c[5])" }; Get-Content ../backend/routes/auth.js | Select-Object -Index ((8..24)+(113..134)); Get-Content ../client/src/components/Chat/MessageInput.jsx | Select-Object -Index (98..120); rg -n 'form|name|status|text' mobile-web/Dock.jsx -M 132 | Select-Object -Last 14; adb devices -l
```

Exit 0. Mapped input labels and validation. No ADB device.

## Batch 16

```powershell
Get-Content QA_Testing/DISCOVERY/03_COMPONENT_AND_INPUT_INVENTORY.md | Where-Object {$_ -match '^\| INPUT-'} | Select-Object -Last 15 | ForEach-Object { $c=$_ -split '\|'; "$($c[1]) $($c[4]) $($c[5])" }; rg -n 'label=|Toggle|Select' ../client/src/components/UI/AppSettingsModal.jsx -M 102 | Select-Object -First 36; rg -n 'path|turn:|stun:|settings|useState' ../client/src/context/CallContext.jsx -M 90 | Select-Object -First 12; Get-Content ../backend/routes/social.js | Select-Object -Index ((144..168)+(214..232)); Get-Content ../backend/store.js | Select-Object -Index (77..101); Get-Content mobile-web/Dock.jsx | Select-Object -Index (342..356); adb devices -l
```

Exit 0. Checked settings switches, model and profile bindings. Device absent.

## Batch 17

```powershell
adb devices -l; rg -n '^(const|function|export)|onClick|aria-label=' ../client/src/components/UI/AppSettingsModal.jsx -M 95 | Select-Object -Last 20; rg -n 'function |\.use\(|res\.json' ../backend/routes/social.js -M 88 | Select-Object -Last 21; rg -n 'name:|text:|description:|community:|visibility:' ../backend/routes/social.js -M 125 | Select-Object -Last 13; Get-Content ../client/src/components/Social/SocialHub.jsx | Select-Object -Index ((349..356)+(639..647)); Get-Content ../backend/routes/messages.js | Select-Object -First 25; Get-Content ../client/src/components/Chat/ContactModal.jsx -First 27; Get-Content ../backend/server.js | Select-Object -Index (53..62); Get-ChildItem node_modules/.bin -Name | Select-String 'maestro|appium|expo.cmd'; git status --porcelain --untracked-files=no -- .
```

Exit 0. Checked social handlers, memberships, settings, test tools and Git. Device absent.

## Batch 18

```powershell
adb devices -l; adb get-state; Get-NetTCPConnection -State Listen -LocalPort 8081 -ErrorAction SilentlyContinue | Select-Object LocalAddress,OwningProcess; curl.exe -sS --max-time 4 http://localhost:8081/status; Get-Content ../backend/routes/social.js | Select-Object -Index (247..256); Get-Content mobile-web/README.md -First 17; Get-Content ../backend/server.js | Select-Object -Index (81..85); Get-Content mobile-web/test.cjs -First 9; Get-Content src/app/_layout.jsx -First 18; Get-Content ../client/src/context/CallContext.jsx | Select-String 'stun:|turn:' | ForEach-Object {if($_ -match 'stun:'){'STUN reference'}else{'TURN reference'}}
```

Exit 0. Metro still running PID 7788. No ADB device. Confirmed STUN references.

## Batch 19

```powershell
$source = Get-Content -Encoding UTF8 QA_Testing/EVIDENCE/discovery/extractor.md; $OutputEncoding = [System.Text.UTF8Encoding]::new($false); $source[5..($source.Count-2)] | node; adb devices -l; git status --short --untracked-files=normal -- .; Get-ChildItem QA_Testing/DISCOVERY -File | Select-Object Name,Length
```

Exit 0. Final source generation, counts 70 / 76 / 480 / 65 / 61 / 84. ADB empty.

## Batch 20

```powershell
@'
const fs=require('fs'),path=require('path'),assert=require('assert'),base='QA_Testing/DISCOVERY/';
const read=f=>fs.readFileSync(f,'utf8');
const names=fs.readdirSync(base,{recursive:true}).filter(f=>f.endsWith('.md'));
const files=names.map(n=>read(base+n));let issues=[];
for(const [i,s] of files.entries()){
assert.ok(s.length&& !s.includes('\uFFFD'));for(const m of s.matchAll(/\]\(((?:\.\.\/|SCREENS\/|\d\d_)[^)]*?\.md)\)/g))if(!fs.existsSync(path.resolve(path.dirname(base+names[i]),m[1])))issues.push(m[1]);
}
const all=files.join('\n'),idx=read(base+'02_SCREEN_INDEX.md');
for(const [tag,expected] of Object.entries({SCREEN:70,COMP:76,ELEMENT:480,INPUT:65,API:61,FLOW:84})){
let pat=new RegExp('^\\| ('+tag+'-\\d{3}) \\|','gm');
let rows=[...files.filter((s,i)=>!names[i].startsWith('SCREENS')).join('\n').matchAll(pat)].map(m=>m[1]);
let reg=new Set(rows);assert.equal(reg.size,expected,tag);
const refs=new Set(all.match(new RegExp(tag+'-\\d{3}','g'))||[]);assert.deepEqual([...refs].filter(v=>!reg.has(v)),[]);console.log(tag,reg.size)}
const papers=names.filter(n=>n.startsWith('SCREENS'));assert.equal(papers.length,70);
for(const n of papers){assert(idx.includes(n.replaceAll('\\','/')));assert(read(base+n).startsWith('# '+path.basename(n).slice(0,10)))}
assert.deepEqual(issues,[]);assert(!/eyJ[\w-]{15,}\.|mongodb\+srv:\/\/|-----BEGIN .*PRIVATE KEY-----/.test(all));
console.log('OK',names.length,'files. Index and links resolved.');
'@ | node; Get-Content QA_Testing/DISCOVERY/99_DISCOVERY_SUMMARY.md -First 16; Get-Content QA_Testing/DISCOVERY/00_PROJECT_AND_BUILD.md | Select-String 'Environment references'; adb devices -l
```

Exit 0. Preflight counts passed. Missing command log during assembly, rechecked below.

## Batch 21

```powershell
node -e "const fs=require('fs'),d='QA_Testing/DISCOVERY/SCREENS/';for(const n of fs.readdirSync(d)){let s=fs.readFileSync(d+n,'utf8');for(const m of s.matchAll(/([a-zA-Z./]+\.jsx?):(\d+)–(\d+)/g))if(+m[2]>+m[3]||!fs.existsSync(m[1]))console.log(n,m[0]);}"; Get-Content QA_Testing/DISCOVERY/04_API_AND_DATA_FLOW.md -First 15; Get-Content QA_Testing/DISCOVERY/SCREENS/SCREEN-005-chat-and-messages.md -First 15; git status --short --untracked-files=all -- QA_Testing | Measure-Object; adb devices -l
```

Exit 0. Initial source check regex excluded hyphens and underscores, producing partial paths. Replaced with complete-path check. Device absent.

## Extraction record

[Final parser input](extractor.md) is retained in full. The initial in-memory pass before batch 14 ran the prefix through the workflow writer as a PowerShell single-quoted here-string piped to node. It printed screen names and 480 controls, 49 inputs, 86 candidate components, 61 APIs and 84 workflows. Final run adds 16 switch inputs, limits components to mapped owners, marks server public endpoints and writes all screen files. The initial pass is superseded.

## Completion command

Passed. The verifier read 78 discovery Markdown files, resolved links and checked 70 indexed screen documents, their source ranges, all six identifier counts and the three evidence files. ADB returned an empty device list. The final tracked-only status for native-chat was empty, consistent with its untracked parent status.

```powershell
@'
const fs=require('fs'),path=require('path'),assert=require('assert'),base='QA_Testing/DISCOVERY/';
const read=f=>fs.readFileSync(f,'utf8');
const names=fs.readdirSync(base,{recursive:true}).filter(f=>f.endsWith('.md'));
const files=names.map(n=>read(base+n));let issues=[];
for(const [i,s] of files.entries()){
assert.ok(s.length&& !s.includes('\uFFFD'));for(const m of s.matchAll(/\]\(((?:\.\.\/|SCREENS\/|\d\d_)[^)]*?\.md)\)/g))if(!fs.existsSync(path.resolve(path.dirname(base+names[i]),m[1])))issues.push(m[1]);
}
const all=files.join('\n'),idx=read(base+'02_SCREEN_INDEX.md');
for(const [tag,expected] of Object.entries({SCREEN:70,COMP:76,ELEMENT:480,INPUT:65,API:61,FLOW:84})){
let pat=new RegExp('^\\| ('+tag+'-\\d{3}) \\|','gm');
let rows=[...files.filter((s,i)=>!names[i].startsWith('SCREENS')).join('\n').matchAll(pat)].map(m=>m[1]);
let reg=new Set(rows);assert.equal(reg.size,expected,tag);
const refs=new Set(all.match(new RegExp(tag+'-\\d{3}','g'))||[]);assert.deepEqual([...refs].filter(v=>!reg.has(v)),[]);console.log(tag,reg.size)}
const papers=names.filter(n=>n.startsWith('SCREENS'));assert.equal(papers.length,70);
for(const n of papers){assert(idx.includes(n.replaceAll('\\','/')));assert(read(base+n).startsWith('# '+path.basename(n).slice(0,10)))}
for(const n of papers){const line=read(base+n).split('\n').find(x=>x.startsWith('**Evidence**'));const matches=[...line.matchAll(/([\w.\/-]+\.jsx?):(\d+)\u2013(\d+)/g)];assert(matches.length,n);for(const [,f,a,b] of matches){assert(fs.existsSync(f)&&+a<=+b&&+b<=read(f).split('\n').length,n+' '+f)}}
for(const name of ['commands','sources','extractor'])assert(read('QA_Testing/EVIDENCE/discovery/'+name+'.md').length>100);
assert.deepEqual(issues,[]);assert(!/eyJ[\w-]{15,}\.|mongodb\+srv:\/\/|-----BEGIN .*PRIVATE KEY-----/.test(all));
console.log('OK',names.length,'files. Index and links resolved.');
'@ | node; adb devices -l; git status --short --untracked-files=no -- .
```

