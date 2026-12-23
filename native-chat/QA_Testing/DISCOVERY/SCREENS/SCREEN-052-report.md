# SCREEN-052 · Report

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Report

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Safety or report action with target → category and description → submit or cancel. Never send a live moderation report in discovery.

**Evidence** ../client/src/components/Social/SocialHub.jsx:376–404, ../client/src/components/Social/SocialHub.jsx:424–455, ../client/src/components/Social/SocialHub.jsx:783–842. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-052, FLOW-082 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-025 SocialHub

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-202 | COMP-025 | 046, 051, 052, 054 | ../client/src/components/Social/SocialHub.jsx:380 | form | {kind === 'message' && ( &lt;&gt; &lt;strong&gt;Message request to {person.username}&lt;/strong&gt; &lt;textarea aria-label="I… | onSubmit={(e) =&gt; { e.preventDefault(); const fields = Object.fromEntries(new FormData(e.currentTarget)); if (kind === 'message') run(() =&gt; post('requests', { to: person.id, intro: fields.intro }), 'Request sent'); if (kind === 'block') run(async () =&gt; { await post('block/' + person.id, { block: true }, 'PUT'); await refreshChannels(); }, 'Blocked'); if (kind === 'report') run( (… | No explicit local guard identified |
| ELEMENT-204 | COMP-025 | 052 | ../client/src/components/Social/SocialHub.jsx:427 | select | "Reason" | implicit or delegated | kind === 'report' |
| ELEMENT-205 | COMP-025 | 052 | ../client/src/components/Social/SocialHub.jsx:442 | textarea | "Report details" | implicit or delegated | kind === 'report' |
| ELEMENT-206 | COMP-025 | 052 | ../client/src/components/Social/SocialHub.jsx:446 | button | {{ report: 'Send report', message: 'Send request', block: 'Block', delete: 'Delete' }[kind]} | implicit or delegated | disabled={busy} |
| ELEMENT-207 | COMP-025 | 052 | ../client/src/components/Social/SocialHub.jsx:449 | button | Cancel | onClick={() =&gt; show(null)} | No explicit local guard identified |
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
| INPUT-029 | ELEMENT-204 | 052 | ../client/src/components/Social/SocialHub.jsx:427 | "Reason" | name="category" | implicit or delegated | kind === 'report' | Reason → report category. Options in SocialHub.jsx:427–441. |
| INPUT-030 | ELEMENT-205 | 052 | ../client/src/components/Social/SocialHub.jsx:442 | "Report details" | name="description" placeholder="What happened?" maxLength={1000} | implicit or delegated | kind === 'report' | Report details → description. Trace reports route to ModerationReport. |
| INPUT-034 | ELEMENT-235 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:821 | "Search Discover" | placeholder={ tab === 'Discover' ? 'Username, NexChat ID or community' : 'Find a public community' } value={query} | onChange={(e) =&gt; { setLimit(20); setQuery(e.target.value); }} | ['Discover', 'Communities'].includes(tab) / !dialog / data | Panel query → social?q. Label rewritten per mobile tab. |

| Source | State | Default or options |
| --- | --- | --- |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Social/SocialHub.jsx:383 | e.preventDefault(); |
| ../client/src/components/Social/SocialHub.jsx:810 | {notice && &lt;div role="status"&gt;{notice}&lt;/div&gt;} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Social/SocialHub.jsx:386 | post('requests', { to: person.id, intro: fields.intro }) |
| ../client/src/components/Social/SocialHub.jsx:389 | post('block/' + person.id, { block: true }, 'PUT') |
| ../client/src/components/Social/SocialHub.jsx:395 | api.submitReport(token, { targetType: dialog.targetType, targetId: dialog.targetId, ...fields, }) |
| ../client/src/components/Social/SocialHub.jsx:402 | post('circles/' + dialog.id, {}, 'DELETE') |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-028, API-029

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
