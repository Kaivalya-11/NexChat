# SCREEN-005 · Chat and Messages

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Chat and Messages

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Home with channels, requests or circle data → search, story shortcuts, filter row or settings. Select a row to enter chat or social panel. Your story is a placeholder. Search and filters are local.

**Evidence** mobile-web/Dock.jsx:214–320, mobile-web/Dock.jsx:147–210, mobile-web/Dock.jsx:29–122. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-005, FLOW-071, FLOW-072, FLOW-074, FLOW-075, FLOW-084 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-045 Dock, COMP-048 Workspace, COMP-049 InboxFilters, COMP-050 Inbox

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-305 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:106 | button | "Toggle navigation sidebar" | onClick={() =&gt; setOpen(!open)} | !bottom / aria-expanded={open} |
| ELEMENT-306 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:110 | div | div | onClick={() =&gt; setOpen(false)} | open && !bottom |
| ELEMENT-307 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:112 | button | {'Open '+label} | onClick={() =&gt; activate(label)} | each items.map |
| ELEMENT-308 | COMP-048 | 004, 005 | mobile-web/Dock.jsx:186 | button | Discover | onClick={()=&gt;go('discover')} | No explicit local guard identified |
| ELEMENT-309 | COMP-048 | 004, 005 | mobile-web/Dock.jsx:193 | button | "Your Profile" | onClick={()=&gt;go('profile')} | page!=='profile' / !chat |
| ELEMENT-310 | COMP-049 | 005, 006 | mobile-web/Dock.jsx:242 | button | {'Filter by '+label} | onClick={()=&gt;{ onSelect(label); setExpanded(false); if(moreFilters.includes(label))trigger.current?.focus({preventScroll:true}); }} | aria-pressed={filter===label} |
| ELEMENT-311 | COMP-049 | 005, 006 | mobile-web/Dock.jsx:250 | button | "More message filters" | onClick={()=&gt;setExpanded(!expanded)} | aria-expanded={expanded} |
| ELEMENT-312 | COMP-050 | 005 | mobile-web/Dock.jsx:282 | button | "Search conversations" | onClick={()=&gt;setQuery(query===null?'':null)} | No explicit local guard identified |
| ELEMENT-313 | COMP-050 | 005 | mobile-web/Dock.jsx:283 | button | "Open settings" | onClick={more} | No explicit local guard identified |
| ELEMENT-314 | COMP-050 | 005 | mobile-web/Dock.jsx:285 | input | "Find conversations" | onChange={e=&gt;setQuery(e.target.value)} | query!==null |
| ELEMENT-315 | COMP-050 | 005 | mobile-web/Dock.jsx:288 | button | button | onClick={()=&gt;go('discover')} | query===null |
| ELEMENT-316 | COMP-050 | 005 | mobile-web/Dock.jsx:296 | button | button | onClick={()=&gt;setActiveChannelId(c.id)} | each rows.filter(r=&gt;!r.c.isGroup).map / query===null |
| ELEMENT-317 | COMP-050 | 005 | mobile-web/Dock.jsx:301 | InboxFilters | InboxFilters | onSelect={setFilter} | No explicit local guard identified |
| ELEMENT-318 | COMP-050 | 005 | mobile-web/Dock.jsx:303 | button | button | onClick={()=&gt;openSocial('Requests')} | each requests.map |
| ELEMENT-319 | COMP-050 | 005 | mobile-web/Dock.jsx:306 | button | {!!unreadCounts[c.id] && &lt;strong&gt;{unreadCounts[c.id]}&lt;/strong&gt;} | onClick={()=&gt;setActiveChannelId(c.id)} | each visible.map |
| ELEMENT-320 | COMP-050 | 005 | mobile-web/Dock.jsx:310 | button | button | onClick={()=&gt;openSocial('Circles')} | each updates.map |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-038 | ELEMENT-314 | 005 | mobile-web/Dock.jsx:285 | "Find conversations" | placeholder="Search chats" value={query} autoFocus=true | onChange={e=&gt;setQuery(e.target.value)} | query!==null | Local case-insensitive trimmed match on names, preview, introduction and shared status. |

| Source | State | Default or options |
| --- | --- | --- |
| mobile-web/Dock.jsx:32 | [position, setPosition] | useState(dockPosition) |
| mobile-web/Dock.jsx:152 | [pending,setPending] | useState([]) |
| mobile-web/Dock.jsx:153 | [social,setSocial] | useState({joined:[],circles:[],shared:[]}) |
| mobile-web/Dock.jsx:215 | [expanded,setExpanded] | useState(false) |
| mobile-web/Dock.jsx:261 | [query,setQuery] | useState(null) |
| mobile-web/Dock.jsx:262 | [filter,setFilter] | useState('All') |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| mobile-web/Dock.jsx:84 | event.preventDefault(); |
| mobile-web/Dock.jsx:187 | if(!channelsReady && page==='home') return &lt;p role="status"&gt;Loading conversations…&lt;/p&gt;; |
| mobile-web/Dock.jsx:274 | const matches=text=&gt;text.toLowerCase().includes((query&#124;&#124;'').trim().toLowerCase()); |
| mobile-web/Dock.jsx:314 | {query?.trim()?'No matching conversations':filter==='Circles'?'No circle chats or updates yet':filter==='All'?'No conversations yet':'No '+filter.toLowerCase()+' yet'} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| mobile-web/Dock.jsx:103 | openSocial(label) |
| mobile-web/Dock.jsx:159 | api.social(token,'?q=') |
| mobile-web/Dock.jsx:303 | openSocial('Requests') |
| mobile-web/Dock.jsx:310 | openSocial('Circles') |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
