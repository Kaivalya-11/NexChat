# SCREEN-010 · Friends / All Friends

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Friends / All Friends

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Friends destination → list → Chat opens eligible DM, restricted rows show unavailable. Remove requires confirmation. Discover leaves this page.

**Evidence** mobile-web/Dock.jsx:363–442, mobile-web/Dock.jsx:29–122. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-010, FLOW-073 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-045 Dock, COMP-052 Friends, COMP-083 Generated controls and options

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-305 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:106 | button | "Toggle navigation sidebar" | onClick={() =&gt; setOpen(!open)} | !bottom / aria-expanded={open} |
| ELEMENT-306 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:110 | div | div | onClick={() =&gt; setOpen(false)} | open && !bottom |
| ELEMENT-307 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:112 | button | {'Open '+label} | onClick={() =&gt; activate(label)} | each items.map |
| ELEMENT-327 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:418 | button | {t} | onClick={()=&gt;{setTab(t);setQuery('');}} | each ['All Friends','Requests','Add Friends'].map / aria-pressed={tab===t} |
| ELEMENT-328 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:419 | input | "Search people" | onChange={e=&gt;setQuery(e.target.value)} | tab==='Add Friends' |
| ELEMENT-329 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:427 | button | Accept | onClick={()=&gt;run(()=&gt;api.acceptFriendRequest(token,id))} | incoming / tab==='Requests' / disabled={busy} |
| ELEMENT-330 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:428 | button | Decline | onClick={()=&gt;run(()=&gt;api.declineFriendRequest(token,id))} | incoming / tab==='Requests' / disabled={busy} |
| ELEMENT-331 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:430 | button | Add Friend | onClick={()=&gt;run(()=&gt;api.sendFriendRequest(token,id))} | tab==='Add Friends' / !tab==='Requests' / disabled={busy} |
| ELEMENT-332 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:434 | button | Chat | onClick={()=&gt;startChat(id)} | !user.canChat===false &#124;&#124; unavailable===id / !tab==='Add Friends' / !tab==='Requests' / disabled={busy} |
| ELEMENT-333 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:435 | button | Remove | onClick={()=&gt;{if(confirm('Remove '+nameOf(user)+' from friends?'))run(()=&gt;api.removeFriend(token,id));}} | !tab==='Add Friends' / !tab==='Requests' / disabled={busy} |
| ELEMENT-478 | COMP-083 | 010 | mobile-web/Dock.jsx:415 | option | All Friends | setTab and clear query | Shared template expansion |
| ELEMENT-479 | COMP-083 | 010 | mobile-web/Dock.jsx:415 | option | Requests | setTab and clear query | Shared template expansion |
| ELEMENT-480 | COMP-083 | 010 | mobile-web/Dock.jsx:415 | option | Add Friends | setTab and clear query | Shared template expansion |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-043 | ELEMENT-328 | 010, 011, 012 | mobile-web/Dock.jsx:419 | "Search people" | placeholder="Search by username" value={query} | onChange={e=&gt;setQuery(e.target.value)} | tab==='Add Friends' | Username → friends search. Not persisted as a profile field. |

| Source | State | Default or options |
| --- | --- | --- |
| mobile-web/Dock.jsx:32 | [position, setPosition] | useState(dockPosition) |
| mobile-web/Dock.jsx:367 | [tab,setTab] | useState('All Friends') |
| mobile-web/Dock.jsx:368 | [query,setQuery] | useState('') |
| mobile-web/Dock.jsx:369 | [rows,setRows] | useState([]) |
| mobile-web/Dock.jsx:370 | [unavailable,setUnavailable] | useState(null) |
| mobile-web/Dock.jsx:371 | [error,setError] | useState('') |
| mobile-web/Dock.jsx:372 | [busy,setBusy] | useState(false) |
| mobile-web/Dock.jsx:373 | [version,reload] | React.useReducer(v=&gt;v+1,0) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| mobile-web/Dock.jsx:84 | event.preventDefault(); |
| mobile-web/Dock.jsx:384 | setRows(null);setError(''); |
| mobile-web/Dock.jsx:392 | const users=tab==='All Friends'?await api.getFriends(token):query.trim()?await api.searchUsersForFriends(token,query.trim()):[]; |
| mobile-web/Dock.jsx:396 | } catch(e){if(live)setError(e.message);} |
| mobile-web/Dock.jsx:401 | setBusy(true);setError(''); |
| mobile-web/Dock.jsx:402 | try {await action();reload();} catch(e){setError(e.message);} finally {setBusy(false);} |
| mobile-web/Dock.jsx:405 | setBusy(true);setError(''); |
| mobile-web/Dock.jsx:410 | } catch(e){ |
| mobile-web/Dock.jsx:412 | else if(e.code!=='REQUEST_REQUIRED')setError(e.message); |
| mobile-web/Dock.jsx:413 | } finally {setBusy(false);} |
| mobile-web/Dock.jsx:420 | {error && &lt;p role="alert"&gt;{error}&lt;/p&gt;} |
| mobile-web/Dock.jsx:433 | ? &lt;small role="status"&gt;Chat unavailable&lt;/small&gt; |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| mobile-web/Dock.jsx:103 | openSocial(label) |
| mobile-web/Dock.jsx:389 | api.getFriendRequests(token) |
| mobile-web/Dock.jsx:392 | api.getFriends(token) |
| mobile-web/Dock.jsx:392 | api.searchUsersForFriends(token,query.trim()) |
| mobile-web/Dock.jsx:407 | api.getOrCreateDM(token,id) |
| mobile-web/Dock.jsx:427 | api.acceptFriendRequest(token,id) |
| mobile-web/Dock.jsx:428 | api.declineFriendRequest(token,id) |
| mobile-web/Dock.jsx:430 | api.sendFriendRequest(token,id) |
| mobile-web/Dock.jsx:435 | api.removeFriend(token,id) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-017, API-018, API-019, API-020, API-021, API-022, API-023

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
