# SCREEN-020 · Start direct message

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Start direct message

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Conversation menu → choose eligible person → DM opens or error. Cancel returns to menu.

**Evidence** ../client/src/components/Sidebar/StartDMModal.jsx:1–107. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-020, FLOW-081 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-021 StartDMModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-179 | COMP-021 | 020 | ../client/src/components/Sidebar/StartDMModal.jsx:36 | motion.div | motion.div | onClick={onClose} | No explicit local guard identified |
| ELEMENT-180 | COMP-021 | 020 | ../client/src/components/Sidebar/StartDMModal.jsx:44 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-181 | COMP-021 | 020 | ../client/src/components/Sidebar/StartDMModal.jsx:55 | button | "Close direct message modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-182 | COMP-021 | 020 | ../client/src/components/Sidebar/StartDMModal.jsx:66 | motion.div | motion.div | onClick={() =&gt; handleStartDM(u.id)} | each users.map |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Sidebar/StartDMModal.jsx:12 | [users, setUsers] | useState([]) |
| ../client/src/components/Sidebar/StartDMModal.jsx:13 | [loading, setLoading] | useState(true) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Sidebar/StartDMModal.jsx:20 | .finally(() =&gt; setLoading(false)); |
| ../client/src/components/Sidebar/StartDMModal.jsx:29 | } catch (err) { |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Sidebar/StartDMModal.jsx:16 | api.getAllUsers(token) .then(data =&gt; { setUsers(data.filter(u =&gt; u.id !== user.id)); }) .finally(() =&gt; setLoading(false)) |
| ../client/src/components/Sidebar/StartDMModal.jsx:16 | api.getAllUsers(token) .then(data =&gt; { setUsers(data.filter(u =&gt; u.id !== user.id)); }) |
| ../client/src/components/Sidebar/StartDMModal.jsx:16 | api.getAllUsers(token) |
| ../client/src/components/Sidebar/StartDMModal.jsx:25 | api.getOrCreateDM(token, targetUserId) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006, API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-017, API-018, API-019, API-020, API-021, API-022, API-023

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
