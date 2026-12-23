# SCREEN-006 · More message filters

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → More message filters

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Messages → chevron → Communities, Circles or Requests. Select, tap outside, Escape or back to dismiss. All, Direct Messages and Channels stay visible.

**Evidence** mobile-web/Dock.jsx:214–256. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-006, FLOW-074 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-049 InboxFilters, COMP-083 Generated controls and options

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-310 | COMP-049 | 005, 006 | mobile-web/Dock.jsx:242 | button | {'Filter by '+label} | onClick={()=&gt;{ onSelect(label); setExpanded(false); if(moreFilters.includes(label))trigger.current?.focus({preventScroll:true}); }} | aria-pressed={filter===label} |
| ELEMENT-311 | COMP-049 | 005, 006 | mobile-web/Dock.jsx:250 | button | "More message filters" | onClick={()=&gt;setExpanded(!expanded)} | aria-expanded={expanded} |
| ELEMENT-447 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | All | Filter inbox rows. Last three reached through chevron. | Shared template expansion |
| ELEMENT-448 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | Direct Messages | Filter inbox rows. Last three reached through chevron. | Shared template expansion |
| ELEMENT-449 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | Channels | Filter inbox rows. Last three reached through chevron. | Shared template expansion |
| ELEMENT-450 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | Communities | Filter inbox rows. Last three reached through chevron. | Shared template expansion |
| ELEMENT-451 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | Circles | Filter inbox rows. Last three reached through chevron. | Shared template expansion |
| ELEMENT-452 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | Requests | Filter inbox rows. Last three reached through chevron. | Shared template expansion |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| mobile-web/Dock.jsx:215 | [expanded,setExpanded] | useState(false) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
