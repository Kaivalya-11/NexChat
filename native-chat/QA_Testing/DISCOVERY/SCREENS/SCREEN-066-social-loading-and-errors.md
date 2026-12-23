# SCREEN-066 · Social loading and errors

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Social loading and errors

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Opening panel → pending data, notice and retry or content. Back closes editor before panel.

**Evidence** ../client/src/components/Social/SocialHub.jsx:131–265, ../client/src/components/Social/SocialHub.jsx:783–842. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-066 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-025 SocialHub

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-231 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:783 | dialog | "NexChat social" | onClick={(e) =&gt; { if (e.target === e.currentTarget) go(''); }} | No explicit local guard identified |
| ELEMENT-232 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:796 | button | "Close Discover" | onClick={() =&gt; go('')} | No explicit local guard identified |
| ELEMENT-233 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:802 | button | {t} {t === 'Requests' && incoming &gt; 0 ? ' (' + incoming + ')' : ''} | onClick={() =&gt; go(t)} | each Object.entries(tabs).map / aria-pressed={t === tab} |
| ELEMENT-234 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:812 | button | Retry | onClick={load} | !data && notice |
| ELEMENT-235 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:821 | input | "Search Discover" | onChange={(e) =&gt; { setLimit(20); setQuery(e.target.value); }} | ['Discover', 'Communities'].includes(tab) / !dialog / data |
| ELEMENT-236 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:829 | button | "Scan or share QR" | onClick={() =&gt; go('My ID')} | ['Discover', 'Communities'].includes(tab) / !dialog / data |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-034 | ELEMENT-235 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:821 | "Search Discover" | placeholder={ tab === 'Discover' ? 'Username, NexChat ID or community' : 'Find a public community' } value={query} | onChange={(e) =&gt; { setLimit(20); setQuery(e.target.value); }} | ['Discover', 'Communities'].includes(tab) / !dialog / data | Panel query → social?q. Label rewritten per mobile tab. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Social/SocialHub.jsx:135 | [tab, setTab] | useState('') |
| ../client/src/components/Social/SocialHub.jsx:136 | [data, setData] | useState(null) |
| ../client/src/components/Social/SocialHub.jsx:137 | [query, setQuery] | useState('') |
| ../client/src/components/Social/SocialHub.jsx:138 | [notice, say] | useState('') |
| ../client/src/components/Social/SocialHub.jsx:139 | [busy, setBusy] | useState(false) |
| ../client/src/components/Social/SocialHub.jsx:140 | [dialog, show] | useState(null) |
| ../client/src/components/Social/SocialHub.jsx:141 | [draft, setDraft] | useState(blank) |
| ../client/src/components/Social/SocialHub.jsx:142 | [prefs, changePrefs] | useState(null) |
| ../client/src/components/Social/SocialHub.jsx:143 | [filter, filterBy] | useState('All') |
| ../client/src/components/Social/SocialHub.jsx:147 | [limit, setLimit] | useState(20) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Social/SocialHub.jsx:165 | } catch (e) { |
| ../client/src/components/Social/SocialHub.jsx:205 | e.preventDefault(); |
| ../client/src/components/Social/SocialHub.jsx:223 | const match = /^nexchat:(NX-[a-z0-9]{1,19})$/i.exec(value.trim()); |
| ../client/src/components/Social/SocialHub.jsx:243 | if (locked.current) return; |
| ../client/src/components/Social/SocialHub.jsx:245 | setBusy(true); |
| ../client/src/components/Social/SocialHub.jsx:258 | } catch (e) { |
| ../client/src/components/Social/SocialHub.jsx:262 | setBusy(false); |
| ../client/src/components/Social/SocialHub.jsx:810 | {notice && &lt;div role="status"&gt;{notice}&lt;/div&gt;} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Social/SocialHub.jsx:163 | api.social(token, '?q=' + encodeURIComponent(query)) |
| ../client/src/components/Social/SocialHub.jsx:235 | api.social(token, '/' + path, method, body) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
