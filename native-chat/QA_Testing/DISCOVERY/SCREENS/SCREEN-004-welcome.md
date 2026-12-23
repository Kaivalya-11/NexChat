# SCREEN-004 · Welcome

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Welcome

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Signed in with no active inbox content → Discover, profile or floating navigation. Loading precedes resolution. First pending introduction changes the home branch.

**Evidence** mobile-web/Dock.jsx:147–210, mobile-web/Dock.jsx:29–122. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-004, FLOW-071, FLOW-072 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-045 Dock, COMP-048 Workspace

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-305 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:106 | button | "Toggle navigation sidebar" | onClick={() =&gt; setOpen(!open)} | !bottom / aria-expanded={open} |
| ELEMENT-306 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:110 | div | div | onClick={() =&gt; setOpen(false)} | open && !bottom |
| ELEMENT-307 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:112 | button | {'Open '+label} | onClick={() =&gt; activate(label)} | each items.map |
| ELEMENT-308 | COMP-048 | 004, 005 | mobile-web/Dock.jsx:186 | button | Discover | onClick={()=&gt;go('discover')} | No explicit local guard identified |
| ELEMENT-309 | COMP-048 | 004, 005 | mobile-web/Dock.jsx:193 | button | "Your Profile" | onClick={()=&gt;go('profile')} | page!=='profile' / !chat |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| mobile-web/Dock.jsx:32 | [position, setPosition] | useState(dockPosition) |
| mobile-web/Dock.jsx:152 | [pending,setPending] | useState([]) |
| mobile-web/Dock.jsx:153 | [social,setSocial] | useState({joined:[],circles:[],shared:[]}) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| mobile-web/Dock.jsx:84 | event.preventDefault(); |
| mobile-web/Dock.jsx:187 | if(!channelsReady && page==='home') return &lt;p role="status"&gt;Loading conversations…&lt;/p&gt;; |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| mobile-web/Dock.jsx:103 | openSocial(label) |
| mobile-web/Dock.jsx:159 | api.social(token,'?q=') |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
