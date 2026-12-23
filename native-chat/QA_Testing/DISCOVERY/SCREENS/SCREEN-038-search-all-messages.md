# SCREEN-038 · Search all messages

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Search all messages

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Conversation header or settings menu → query → select result or close. Verify empty and unavailable results.

**Evidence** ../client/src/components/UI/SearchModal.jsx:1–124. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-038 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-034 SearchModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-287 | COMP-034 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:46 | motion.div | motion.div | onClick={onClose} | No explicit local guard identified |
| ELEMENT-288 | COMP-034 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:54 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-289 | COMP-034 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:65 | input | "Search all messages" | onChange={e =&gt; setQuery(e.target.value)} | No explicit local guard identified |
| ELEMENT-290 | COMP-034 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:81 | button | "Close search modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-291 | COMP-034 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:95 | motion.div | motion.div | onClick={() =&gt; handleSelect(msg.channelId)} | each results.map |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-036 | ELEMENT-289 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:65 | "Search all messages" | type="text" placeholder="Search all messages..." value={query} | onChange={e =&gt; setQuery(e.target.value)} | No explicit local guard identified | Query → messages/search/all. Results require accessible conversations. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/UI/SearchModal.jsx:11 | [query, setQuery] | useState('') |
| ../client/src/components/UI/SearchModal.jsx:12 | [results, setResults] | useState([]) |
| ../client/src/components/UI/SearchModal.jsx:13 | [loading, setLoading] | useState(false) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/UI/SearchModal.jsx:22 | if (query.trim().length &gt; 1) { |
| ../client/src/components/UI/SearchModal.jsx:23 | setLoading(true); |
| ../client/src/components/UI/SearchModal.jsx:27 | } catch (err) { |
| ../client/src/components/UI/SearchModal.jsx:30 | setLoading(false); |
| ../client/src/components/UI/SearchModal.jsx:86 | {!loading && query.length &gt; 1 && results.length === 0 && ( |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/UI/SearchModal.jsx:25 | api.searchMessages(token, query) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-024, API-025, API-026, API-027

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
