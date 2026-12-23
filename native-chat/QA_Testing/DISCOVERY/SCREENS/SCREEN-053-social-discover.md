# SCREEN-053 · Social Discover

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Social Discover

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Conditional shared SocialHub view, distinct from mobile swipe Discover. Check QR result entry and missing normal tab navigation.

**Evidence** ../client/src/components/Social/SocialHub.jsx:490–566, ../client/src/components/Social/SocialHub.jsx:783–842. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-053, FLOW-076 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-025 SocialHub

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-211 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:504 | button | {f} | onClick={() =&gt; { setLimit(20); filterBy(f); }} | each ['All', 'Mutual friends', 'Interests', 'Nearby'].map / aria-pressed={filter === f} |
| ELEMENT-212 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:536 | button | {p.requested ? 'Friend request pending' : 'Add friend'} | onClick={() =&gt; run(() =&gt; api.sendFriendRequest(token, p.id), 'Friend request sent')} | !p.friend && p.allowFriends / each people.slice(0, limit).map / disabled={p.requested} |
| ELEMENT-213 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:545 | button | {p.messaging === 'open' ? 'Message' : 'Request chat'} | onClick={() =&gt; message(p)} | p.messaging !== 'off' / each people.slice(0, limit).map |
| ELEMENT-214 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:549 | button | Report | onClick={() =&gt; report('user', p.id)} | each people.slice(0, limit).map |
| ELEMENT-215 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:550 | button | Block | onClick={() =&gt; block(p)} | each people.slice(0, limit).map |
| ELEMENT-216 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:555 | button | Show more people ( {people.length - limit} remaining) | onClick={() =&gt; setLimit(n =&gt; n + 20)} | people.length &gt; limit |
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
| ../client/src/components/Social/SocialHub.jsx:514 | {people.slice(0, limit).map((p) =&gt; ( |
| ../client/src/components/Social/SocialHub.jsx:531 | .filter(Boolean) |
| ../client/src/components/Social/SocialHub.jsx:555 | {people.length &gt; limit && &lt;button className="nx-more" onClick={() =&gt; setLimit(n =&gt; n + 20)}&gt; |
| ../client/src/components/Social/SocialHub.jsx:559 | {rooms.length &gt; 0 && ( |
| ../client/src/components/Social/SocialHub.jsx:562 | &lt;div className="nx-grid"&gt;{rooms.slice(0, 6).map((c) =&gt; community(c, false))}&lt;/div&gt; |
| ../client/src/components/Social/SocialHub.jsx:810 | {notice && &lt;div role="status"&gt;{notice}&lt;/div&gt;} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Social/SocialHub.jsx:539 | api.sendFriendRequest(token, p.id) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-017, API-018, API-019, API-020, API-021, API-022, API-023, API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
