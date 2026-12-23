# SCREEN-007 · Floating navigation

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Floating navigation

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Header menu on non-inbox pages opens draggable vertical navigation. Drag snaps to edge for this JS session. Bottom navigation in inbox and social panels is fixed. Select destination or dismiss.

**Evidence** mobile-web/Dock.jsx:29–122. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-007 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-045 Dock, COMP-083 Generated controls and options

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-305 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:106 | button | "Toggle navigation sidebar" | onClick={() =&gt; setOpen(!open)} | !bottom / aria-expanded={open} |
| ELEMENT-306 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:110 | div | div | onClick={() =&gt; setOpen(false)} | open && !bottom |
| ELEMENT-307 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:112 | button | {'Open '+label} | onClick={() =&gt; activate(label)} | each items.map |
| ELEMENT-453 | COMP-083 | 007 | mobile-web/Dock.jsx:14 | option | Messages | activate → workspace or social panel | Shared template expansion |
| ELEMENT-454 | COMP-083 | 007 | mobile-web/Dock.jsx:14 | option | Friends | activate → workspace or social panel | Shared template expansion |
| ELEMENT-455 | COMP-083 | 007 | mobile-web/Dock.jsx:14 | option | Communities | activate → workspace or social panel | Shared template expansion |
| ELEMENT-456 | COMP-083 | 007 | mobile-web/Dock.jsx:14 | option | Circles | activate → workspace or social panel | Shared template expansion |
| ELEMENT-457 | COMP-083 | 007 | mobile-web/Dock.jsx:14 | option | Requests | activate → workspace or social panel | Shared template expansion |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| mobile-web/Dock.jsx:32 | [position, setPosition] | useState(dockPosition) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| mobile-web/Dock.jsx:84 | event.preventDefault(); |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| mobile-web/Dock.jsx:103 | openSocial(label) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
