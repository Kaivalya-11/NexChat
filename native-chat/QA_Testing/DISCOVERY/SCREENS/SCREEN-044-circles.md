# SCREEN-044 · Circles

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Circles

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Dock → personal circles and shared updates → edit, delete or start group chat. Empty updates state is distinct.

**Evidence** ../client/src/components/Social/SocialHub.jsx:580–630, ../client/src/components/Social/SocialHub.jsx:783–842, mobile-web/SocialPages.jsx:1–42. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-044, FLOW-075 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-025 SocialHub, COMP-055 CirclesIcon, COMP-056 EmptyState, COMP-057 CreateLabel, COMP-058 RequestInfo

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-218 | COMP-025 | 044 | ../client/src/components/Social/SocialHub.jsx:583 | button | + New circle | onClick={() =&gt; show({ kind: 'circle' })} | No explicit local guard identified |
| ELEMENT-219 | COMP-025 | 044 | ../client/src/components/Social/SocialHub.jsx:599 | button | Edit | onClick={() =&gt; { setDraft(c); show({ kind: 'circle' }); }} | each data.circles.map |
| ELEMENT-220 | COMP-025 | 044 | ../client/src/components/Social/SocialHub.jsx:607 | button | Start group chat | onClick={() =&gt; { setDraft({ ...blank(), members: c.members }); show({ kind: 'community' }); }} | each data.circles.map / disabled={!c.members.length} |
| ELEMENT-221 | COMP-025 | 044 | ../client/src/components/Social/SocialHub.jsx:616 | button | Delete | onClick={() =&gt; show({ kind: 'delete', id: c.id })} | each data.circles.map |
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

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| mobile-web/SocialPages.jsx:35 | &lt;span aria-hidden="true"&gt;{Array.from(name)[0].toUpperCase()}&lt;/span&gt; |
| ../client/src/components/Social/SocialHub.jsx:810 | {notice && &lt;div role="status"&gt;{notice}&lt;/div&gt;} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
