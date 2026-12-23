# SCREEN-033 · Forward message

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Forward message

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Forward action → select destination → forward or cancel. Requires explicit synthetic write scope.

**Evidence** ../client/src/components/UI/ForwardModal.jsx:1–155. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-033, FLOW-079 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-031 ForwardModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-267 | COMP-031 | 033 | ../client/src/components/UI/ForwardModal.jsx:22 | motion.div | motion.div | onClick={onClose} | No explicit local guard identified |
| ELEMENT-268 | COMP-031 | 033 | ../client/src/components/UI/ForwardModal.jsx:40 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-269 | COMP-031 | 033 | ../client/src/components/UI/ForwardModal.jsx:65 | button | "Close forward modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-270 | COMP-031 | 033 | ../client/src/components/UI/ForwardModal.jsx:71 | input | "Search channels or contacts" | onChange={e =&gt; setQuery(e.target.value)} | No explicit local guard identified |
| ELEMENT-271 | COMP-031 | 033 | ../client/src/components/UI/ForwardModal.jsx:113 | motion.div | {isGroup ? ( &lt;div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-active)', display… | onClick={() =&gt; onForward(c.id)} | each filteredChannels.map |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-035 | ELEMENT-270 | 033 | ../client/src/components/UI/ForwardModal.jsx:71 | "Search channels or contacts" | type="text" placeholder="Search channels or contacts..." value={query} | onChange={e =&gt; setQuery(e.target.value)} | No explicit local guard identified | Local forward destination search. Destination used only after selection. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/UI/ForwardModal.jsx:7 | [query, setQuery] | useState('') |

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/UI/ForwardModal.jsx:17 | return name?.toLowerCase().includes(query.toLowerCase()); |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
