# SCREEN-050 · Privacy

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Privacy

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Settings privacy link → update discovery preferences or unblock. Check save errors, reload and blocked list.

**Evidence** ../client/src/components/Social/SocialHub.jsx:694–782, ../client/src/components/Social/SocialHub.jsx:783–842. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-050, FLOW-082 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-025 SocialHub

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-226 | COMP-025 | 050 | ../client/src/components/Social/SocialHub.jsx:705 | input | input | onChange={(e) =&gt; changePrefs({ ...settings, [k]: e.target.checked })} | each Object.entries({ discoverable: 'Show me in search and suggestions', allowFriends: 'Allow friend requests', allowRequests: 'Allow messag… |
| ELEMENT-227 | COMP-025 | 050 | ../client/src/components/Social/SocialHub.jsx:719 | input | "Art, gaming, design" | onChange={(e) =&gt; changePrefs({ ...settings, interests: e.target.value })} | No explicit local guard identified |
| ELEMENT-228 | COMP-025 | 050 | ../client/src/components/Social/SocialHub.jsx:729 | input | "Leave blank to turn off nearby matching" | onChange={(e) =&gt; changePrefs({ ...settings, city: e.target.value })} | No explicit local guard identified |
| ELEMENT-229 | COMP-025 | 050 | ../client/src/components/Social/SocialHub.jsx:739 | button | Save preferences | onClick={() =&gt; run( () =&gt; post( 'preferences', { ...settings, interests: Array.isArray(settings.interests) ? settings.interests : settings.interests.split(','), }, 'PUT', ), 'Preferences saved', ) } | No explicit local guard identified |
| ELEMENT-230 | COMP-025 | 050 | ../client/src/components/Social/SocialHub.jsx:765 | button | Unblock | onClick={() =&gt; run(async () =&gt; { await post('block/' + p.id, { block: false }, 'PUT'); await refreshChannels(); }, 'Unblocked') } | each data.blocked.map |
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
| INPUT-031 | ELEMENT-226 | 050 | ../client/src/components/Social/SocialHub.jsx:705 | input | type="checkbox" checked={settings[k]} | onChange={(e) =&gt; changePrefs({ ...settings, [k]: e.target.checked })} | each Object.entries({ discoverable: 'Show me in search and suggestions', allowFriends: 'Allow friend requests', allowRequests: 'Allow messag… | Preference switches → social/preferences. Inspect dynamic key in SocialHub.jsx:694–718. |
| INPUT-032 | ELEMENT-227 | 050 | ../client/src/components/Social/SocialHub.jsx:719 | "Art, gaming, design" | placeholder="Art, gaming, design" value={ Array.isArray(settings.interests) ? settings.interests.join(', ') : settings.interests } | onChange={(e) =&gt; changePrefs({ ...settings, interests: e.target.value })} | No explicit local guard identified | Interests → social preferences. Verify normalization via social.js:145–157. |
| INPUT-033 | ELEMENT-228 | 050 | ../client/src/components/Social/SocialHub.jsx:729 | "Leave blank to turn off nearby matching" | placeholder="Leave blank to turn off nearby matching" value={settings.city} | onChange={(e) =&gt; changePrefs({ ...settings, city: e.target.value })} | No explicit local guard identified | Optional city → matching preference. Blank disables nearby matching. |
| INPUT-034 | ELEMENT-235 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:821 | "Search Discover" | placeholder={ tab === 'Discover' ? 'Username, NexChat ID or community' : 'Find a public community' } value={query} | onChange={(e) =&gt; { setLimit(20); setQuery(e.target.value); }} | ['Discover', 'Communities'].includes(tab) / !dialog / data | Panel query → social?q. Label rewritten per mobile tab. |

| Source | State | Default or options |
| --- | --- | --- |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Social/SocialHub.jsx:810 | {notice && &lt;div role="status"&gt;{notice}&lt;/div&gt;} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Social/SocialHub.jsx:744 | post( 'preferences', { ...settings, interests: Array.isArray(settings.interests) ? settings.interests : settings.interests.split(','), }, 'PUT', ) |
| ../client/src/components/Social/SocialHub.jsx:768 | post('block/' + p.id, { block: false }, 'PUT') |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
