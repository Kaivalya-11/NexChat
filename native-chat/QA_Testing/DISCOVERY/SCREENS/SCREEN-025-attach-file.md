# SCREEN-025 · Attach file

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Attach file

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Composer plus → document, photos/videos, camera, audio, contact, poll, sticker, emoji or voice. File picker cancel and upload errors return to composer.

**Evidence** ../client/src/components/Chat/MessageInput.jsx:310–410. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-025, FLOW-077, FLOW-078 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-009 MessageInput, COMP-085 Generated controls and options

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-063 | COMP-009 | 023, 025, 034 | ../client/src/components/Chat/MessageInput.jsx:320 | button | "Attach file" | onClick={() =&gt; setShowAttachMenu(!showAttachMenu)} | disabled={isUploading} |
| ELEMENT-064 | COMP-009 | 023, 025, 034 | ../client/src/components/Chat/MessageInput.jsx:366 | button | {item.label} | onClick={() =&gt; { setShowAttachMenu(false); if (item.accept && fileInputRef.current) { fileInputRef.current.accept = item.accept; fileInputRef.current.click(); } else if (item.action === 'camera') { setShowCameraModal(true); } else if (item.action === 'contact') { setShowContactModal(true); } else if (item.action === 'poll') { setShowPollModal(true); } else if (item.action === 'sticker… | each [ { icon: RiFileTextFill, label: 'Document', color: 'var(--accent-secondary)', accept: '.pdf,.doc,.docx,.txt,.csv,.zip,.rar,.xls,.xlsx,… / showAttachMenu |
| ELEMENT-463 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Document | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-464 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Photos & videos | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-465 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Camera | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-466 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Audio | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-467 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Contact | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-468 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Poll | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-469 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | New sticker | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-470 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Emoji | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-471 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Voice message | Select attachment handler in MessageInput:358–390 | Shared template expansion |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-040, API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
