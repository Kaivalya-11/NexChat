# SCREEN-037 · Notifications

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Notifications

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Header options → Notifications → inspect items and dismiss. No assumption of OS notification delivery.

**Evidence** ../client/src/components/UI/NotificationDrawer.jsx:1–82. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-037 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-033 NotificationDrawer

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-284 | COMP-033 | 037 | ../client/src/components/UI/NotificationDrawer.jsx:42 | button | "Clear all notifications" | onClick={clearNotifications} | notifications.length &gt; 0 |
| ELEMENT-285 | COMP-033 | 037 | ../client/src/components/UI/NotificationDrawer.jsx:43 | button | "Close notifications drawer" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-286 | COMP-033 | 037 | ../client/src/components/UI/NotificationDrawer.jsx:55 | motion.div | motion.div | onClick={() =&gt; handleNotificationClick(n.channelId)} | each notifications.map / !notifications.length === 0 |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/UI/NotificationDrawer.jsx:42 | {notifications.length &gt; 0 && &lt;button className="btn-icon" onClick={clearNotifications} aria-label="Clear all notifications" style={{ fontSize: '0.8rem', padding: '4px 8px' }}&gt;Clear&lt;/button&gt;} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
