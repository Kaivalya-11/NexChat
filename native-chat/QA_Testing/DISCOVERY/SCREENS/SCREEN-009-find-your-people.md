# SCREEN-009 · Find your people

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Find your people

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Discover shortcut → view cards, swipe or skip, add friend or request chat. Safety options expose block/report. Exhaustion and retry depend on social response.

**Evidence** mobile-web/Discover.jsx:1–171. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-009, FLOW-072 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-043 Discover

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-296 | COMP-043 | 009 | mobile-web/Discover.jsx:121 | button | Try again | onClick={restart} | people / !active |
| ELEMENT-297 | COMP-043 | 009 | mobile-web/Discover.jsx:122 | button | Back to home | onClick={()=&gt;go('home')} | !active |
| ELEMENT-298 | COMP-043 | 009 | mobile-web/Discover.jsx:125 | motion.article | {person.avatar && &lt;img draggable={false} src={person.avatar} alt="" onError={e=&gt;{e.currentTarget.hidden=true;}}/&gt;} {!… | onPointerDown={start} onPointerMove={drag} onPointerUp={release} onPointerCancel={release} onKeyDown={e=&gt;{ if(i&#124;&#124;e.repeat&#124;&#124;options&#124;&#124;e.target!==e.currentTarget)return; if(e.key==='ArrowLeft')move(-1); if(e.key==='ArrowRight')move(1); }} | each people.slice(0,3).map / !!active |
| ELEMENT-299 | COMP-043 | 009 | mobile-web/Discover.jsx:149 | button | "Profile safety" | onClick={()=&gt;setOptions(!options)} | !i / each people.slice(0,3).map / !!active / disabled={busy} aria-expanded={options} |
| ELEMENT-300 | COMP-043 | 009 | mobile-web/Discover.jsx:151 | button | {action} | onClick={()=&gt;{ setOptions(false); const detail=action==='Block'?{block:person}:{reportUser:person.id}; window.dispatchEvent(new CustomEvent('open-social',{detail:{tab:'Discover',...detail}})); }} | each ['Report','Block'].map / options / !i / each people.slice(0,3).map / !!active |
| ELEMENT-301 | COMP-043 | 009 | mobile-web/Discover.jsx:157 | button | Next profile | onClick={()=&gt;move(-1)} | !i / each people.slice(0,3).map / !!active / disabled={busy} |
| ELEMENT-302 | COMP-043 | 009 | mobile-web/Discover.jsx:161 | input | "Introduction" | onChange={e=&gt;setIntro(e.target.value)} | request / !!active / disabled={busy} |
| ELEMENT-303 | COMP-043 | 009 | mobile-web/Discover.jsx:163 | button | {active.friend?'Friends':active.requested?'Pending':'Add Friend'} | onClick={()=&gt;move(1)} | !!active / disabled={!addable&#124;&#124;busy} |
| ELEMENT-304 | COMP-043 | 009 | mobile-web/Discover.jsx:164 | button | {active.messaging==='off'?'Chat unavailable':active.messaging==='open'?'Message':'Request chat'} | onClick={chat} | !!active / disabled={busy&#124;&#124;active.messaging==='off'&#124;&#124;(request&&!intro.trim())} |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-037 | ELEMENT-302 | 009 | mobile-web/Discover.jsx:161 | "Introduction" | placeholder="Introduce yourself" value={intro} maxLength={400} | onChange={e=&gt;setIntro(e.target.value)} | request / !!active / disabled={busy} | Swipe card introduction → social/requests intro, MessageRequest.intro. |

| Source | State | Default or options |
| --- | --- | --- |
| mobile-web/Discover.jsx:13 | [people,setPeople] | useState(null) |
| mobile-web/Discover.jsx:14 | [busy,setBusy] | useState(false) |
| mobile-web/Discover.jsx:15 | [error,setError] | useState('') |
| mobile-web/Discover.jsx:16 | [intro,setIntro] | useState("Hi! I'd like to chat.") |
| mobile-web/Discover.jsx:17 | [round,restart] | React.useReducer(n=&gt;n+1,0) |
| mobile-web/Discover.jsx:22 | [options,setOptions] | useState(false) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| mobile-web/Discover.jsx:48 | setError('');setPeople(null); |
| mobile-web/Discover.jsx:53 | }).catch(e=&gt;{if(live){setError(e.message);setPeople([]);}}); |
| mobile-web/Discover.jsx:58 | if(locked.current&#124;&#124;gesture.current&#124;&#124;options&#124;&#124;e.button!==0&#124;&#124;e.target.closest('button'))return; |
| mobile-web/Discover.jsx:89 | if(locked.current&#124;&#124;!active&#124;&#124;gesture.current)return; |
| mobile-web/Discover.jsx:91 | locked.current=true;setBusy(true);setError('');setOptions(false); |
| mobile-web/Discover.jsx:96 | setPeople(old=&gt;old.slice(1)); |
| mobile-web/Discover.jsx:98 | } catch(e){if(mounted.current){reset();setError(e.message);}} |
| mobile-web/Discover.jsx:99 | finally {locked.current=false;setBusy(false);} |
| mobile-web/Discover.jsx:102 | if(locked.current&#124;&#124;gesture.current&#124;&#124;!active)return; |
| mobile-web/Discover.jsx:104 | setBusy(true);setError(''); |
| mobile-web/Discover.jsx:107 | await api.social(token,'/requests','POST',{to:active.id,intro:intro.trim()}); |
| mobile-web/Discover.jsx:108 | if(mounted.current)onSent(active,intro.trim()); |
| mobile-web/Discover.jsx:114 | } catch(e){setError(e.message);} finally {locked.current=false;setBusy(false);} |
| mobile-web/Discover.jsx:118 | {error && &lt;p role="alert"&gt;{error}&lt;/p&gt;} |
| mobile-web/Discover.jsx:125 | {people.slice(0,3).map((person,i)=&gt;&lt;motion.article key={person.id} |
| mobile-web/Discover.jsx:143 | {person.interests?.slice(0,2).map(tag=&gt;&lt;span key={tag}&gt;{tag}&lt;/span&gt;)} |
| mobile-web/Discover.jsx:164 | &lt;button className="nc-primary" disabled={busy&#124;&#124;active.messaging==='off'&#124;&#124;(request&&!intro.trim())} onClick={chat}&gt; |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| mobile-web/Discover.jsx:50 | api.social(token,'?q=').then(data=&gt;{ const pending=new Set(data.requests.map(r=&gt;r.user.id)); if(live)setPeople(data.people.filter(p=&gt;!pending.has(p.id))); }).catch(e=&gt;{if(live){setError(e.message);setPeople([… |
| mobile-web/Discover.jsx:50 | api.social(token,'?q=').then(data=&gt;{ const pending=new Set(data.requests.map(r=&gt;r.user.id)); if(live)setPeople(data.people.filter(p=&gt;!pending.has(p.id))); }) |
| mobile-web/Discover.jsx:50 | api.social(token,'?q=') |
| mobile-web/Discover.jsx:94 | api.sendFriendRequest(token,active.id) |
| mobile-web/Discover.jsx:107 | api.social(token,'/requests','POST',{to:active.id,intro:intro.trim()}) |
| mobile-web/Discover.jsx:110 | api.getOrCreateDM(token,active.id) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-017, API-018, API-019, API-020, API-021, API-022, API-023, API-028, API-029, API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
