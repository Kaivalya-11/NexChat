# SCREEN-040 · Confirmation

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Confirmation

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Conditional destructive confirmation → dismiss or confirm. Do not exercise destructive actions during discovery.

**Evidence** ../client/src/components/UI/ConfirmModal.jsx:1–72. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-040 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-029 ConfirmModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-263 | COMP-029 | 040 | ../client/src/components/UI/ConfirmModal.jsx:9 | motion.div | motion.div | onClick={onCancel} | No explicit local guard identified |
| ELEMENT-264 | COMP-029 | 040 | ../client/src/components/UI/ConfirmModal.jsx:26 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-265 | COMP-029 | 040 | ../client/src/components/UI/ConfirmModal.jsx:48 | button | {cancelText} | onClick={onCancel} | No explicit local guard identified |
| ELEMENT-266 | COMP-029 | 040 | ../client/src/components/UI/ConfirmModal.jsx:51 | button | {confirmText} | onClick={() =&gt; { onConfirm(); onCancel(); }} | No explicit local guard identified |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |

## Loading, errors, validation and duplicate protection

Inspect preference storage and document settings events. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. 

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
