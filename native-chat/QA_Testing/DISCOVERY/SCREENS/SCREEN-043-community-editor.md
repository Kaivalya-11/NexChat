# SCREEN-043 · Community editor

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Community editor

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Communities create or circle Start group chat → name, visibility and people → submit or cancel. Successful entry selects channel.

**Evidence** ../client/src/components/Social/SocialHub.jsx:277–375, ../client/src/components/Social/SocialHub.jsx:783–842. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-043, FLOW-074 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-025 SocialHub

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-193 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:282 | input | input | onChange={(e) =&gt; setDraft({ ...draft, members: e.target.checked ? [...draft.members, p.id] : draft.members.filter((x) =&gt; x !== p.id), }) } | each data.contacts.map |
| ELEMENT-194 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:303 | form | {circle ? ( &lt;&gt; &lt;input aria-label="Circle status" placeholder="Status for this circle (optional)" maxLength={180} valu… | onSubmit={(e) =&gt; { e.preventDefault(); run( () =&gt; post(circle ? 'circles' : 'communities', draft), circle ? 'Circle saved' : 'Community created', !circle, ); }} | No explicit local guard identified |
| ELEMENT-195 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:315 | input | "Name" | onChange={(e) =&gt; setDraft({ ...draft, name: e.target.value })} | required=true |
| ELEMENT-196 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:325 | input | "Circle status" | onChange={(e) =&gt; setDraft({ ...draft, status: e.target.value })} | circle |
| ELEMENT-197 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:332 | input | input | onChange={(e) =&gt; setDraft({ ...draft, temporary: e.target.checked })} | circle |
| ELEMENT-198 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:343 | input | "Community description" | onChange={(e) =&gt; setDraft({ ...draft, description: e.target.value })} | !circle |
| ELEMENT-199 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:348 | select | "Visibility" | onChange={(e) =&gt; setDraft({ ...draft, visibility: e.target.value })} | !circle |
| ELEMENT-200 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:360 | button | {circle ? 'Save circle' : 'Create & open'} | implicit or delegated | disabled={busy &#124;&#124; !draft.name.trim()} |
| ELEMENT-201 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:363 | button | Cancel | onClick={() =&gt; { show(null); setDraft(blank()); }} | No explicit local guard identified |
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
| INPUT-022 | ELEMENT-193 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:282 | input | type="checkbox" checked={draft.members.includes(p.id)} | onChange={(e) =&gt; setDraft({ ...draft, members: e.target.checked ? [...draft.members, p.id] : draft.members.filter((x) =&gt; x !== p.id), }) } | each data.contacts.map | Selected friends → members list for circle or community. |
| INPUT-023 | ELEMENT-195 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:315 | "Name" | placeholder={circle ? 'Close friends' : 'Photography club'} value={draft.name} required=true maxLength={40} | onChange={(e) =&gt; setDraft({ ...draft, name: e.target.value })} | required=true | Draft name → circle name (40 server clean) or Channel.name. Verify editor mode. |
| INPUT-024 | ELEMENT-196 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:325 | "Circle status" | placeholder="Status for this circle (optional)" value={draft.status} maxLength={180} | onChange={(e) =&gt; setDraft({ ...draft, status: e.target.value })} | circle | Circle status → User.circles.status, server clean to 180. |
| INPUT-025 | ELEMENT-197 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:332 | input | type="checkbox" checked={Boolean(draft.temporary)} | onChange={(e) =&gt; setDraft({ ...draft, temporary: e.target.checked })} | circle | Temporary boolean → expiration in 24 hours or null. |
| INPUT-026 | ELEMENT-198 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:343 | "Community description" | placeholder="What is this community about?" value={draft.description} | onChange={(e) =&gt; setDraft({ ...draft, description: e.target.value })} | !circle | Community description → Channel.description. Server clean to 240. |
| INPUT-027 | ELEMENT-199 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:348 | "Visibility" | value={draft.visibility} | onChange={(e) =&gt; setDraft({ ...draft, visibility: e.target.value })} | !circle | Public or private → Channel.community. Non-public coerced private. |
| INPUT-034 | ELEMENT-235 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:821 | "Search Discover" | placeholder={ tab === 'Discover' ? 'Username, NexChat ID or community' : 'Find a public community' } value={query} | onChange={(e) =&gt; { setLimit(20); setQuery(e.target.value); }} | ['Discover', 'Communities'].includes(tab) / !dialog / data | Panel query → social?q. Label rewritten per mobile tab. |

| Source | State | Default or options |
| --- | --- | --- |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Social/SocialHub.jsx:306 | e.preventDefault(); |
| ../client/src/components/Social/SocialHub.jsx:360 | &lt;button className="nx-primary" disabled={busy &#124;&#124; !draft.name.trim()}&gt; |
| ../client/src/components/Social/SocialHub.jsx:810 | {notice && &lt;div role="status"&gt;{notice}&lt;/div&gt;} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Social/SocialHub.jsx:308 | post(circle ? 'circles' : 'communities', draft) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
