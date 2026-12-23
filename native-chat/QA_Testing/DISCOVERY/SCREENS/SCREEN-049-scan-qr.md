# SCREEN-049 · Scan QR

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Scan QR

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** My ID → camera or image file → decode and find identity. Invalid code or denied camera shows feedback. No automatic friendship.

**Evidence** ../client/src/components/Social/SocialHub.jsx:39–130, ../client/src/components/Social/SocialHub.jsx:670–693. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-049, FLOW-076 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-024 Scanner, COMP-025 SocialHub

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-190 | COMP-024 | 049 | ../client/src/components/Social/SocialHub.jsx:121 | button | {live ? 'Stop camera' : 'Scan QR'} | onClick={() =&gt; setLive(!live)} | No explicit local guard identified |
| ELEMENT-191 | COMP-024 | 049 | ../client/src/components/Social/SocialHub.jsx:124 | input | input | onChange={scanFile} | No explicit local guard identified |
| ELEMENT-192 | COMP-024 | 049 | ../client/src/components/Social/SocialHub.jsx:127 | video | video | implicit or delegated | live |
| ELEMENT-225 | COMP-025 | 048, 049 | ../client/src/components/Social/SocialHub.jsx:679 | button | Copy ID | onClick={async () =&gt; { try { await navigator.clipboard.writeText(data.me.handle); say('Copied NexChat ID'); } catch { say('Select and copy the ID above.'); } }} | No explicit local guard identified |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-021 | ELEMENT-191 | 049 | ../client/src/components/Social/SocialHub.jsx:124 | input | type="file" accept="image/*" | onChange={scanFile} | No explicit local guard identified | Image or camera → local QR decoding → identity lookup. No DB field. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Social/SocialHub.jsx:41 | [live, setLive] | useState(false) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Social/SocialHub.jsx:113 | if (!result &#124;&#124; !found(result.data)) error('Choose a clear NexChat QR code.'); |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Social/SocialHub.jsx:54 | navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
