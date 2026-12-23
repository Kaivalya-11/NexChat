# SCREEN-041 · Connection and announcements

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Connection and announcements

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Global overlays → connection changes or eligible announcement → dismiss or recover. Check reconnect without assuming offline queueing.

**Evidence** ../client/src/components/UI/ConnectionBanner.jsx:1–47, ../client/src/components/UI/AnnouncementBanner.jsx:1–328, ../client/src/context/SocketContext.jsx:1–79. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-041, FLOW-084 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-026 AnnouncementBanner, COMP-030 ConnectionBanner, COMP-038 SocketProvider

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-237 | COMP-026 | 041 | ../client/src/components/UI/AnnouncementBanner.jsx:182 | button | Details | onClick={() =&gt; setSelectedAnnouncement(current)} | No explicit local guard identified |
| ELEMENT-238 | COMP-026 | 041 | ../client/src/components/UI/AnnouncementBanner.jsx:203 | button | "Dismiss announcement" | onClick={() =&gt; handleDismiss(current.id)} | current.isDismissible |
| ELEMENT-239 | COMP-026 | 041 | ../client/src/components/UI/AnnouncementBanner.jsx:267 | button | button | onClick={() =&gt; setSelectedAnnouncement(null)} | selectedAnnouncement |
| ELEMENT-240 | COMP-026 | 041 | ../client/src/components/UI/AnnouncementBanner.jsx:306 | button | Close | onClick={() =&gt; setSelectedAnnouncement(null)} | selectedAnnouncement |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/UI/AnnouncementBanner.jsx:55 | [announcements, setAnnouncements] | useState([]) |
| ../client/src/components/UI/AnnouncementBanner.jsx:56 | [selectedAnnouncement, setSelectedAnnouncement] | useState(null) |
| ../client/src/components/UI/AnnouncementBanner.jsx:57 | [dismissedIds, setDismissedIds] | useState([]) |
| ../client/src/context/SocketContext.jsx:9 | [socket, setSocket] | useState(null) |
| ../client/src/context/SocketContext.jsx:10 | [isConnected, setIsConnected] | useState(false) |
| ../client/src/context/SocketContext.jsx:11 | [connectionState, setConnectionState] | useState('disconnected') |
| ../client/src/context/SocketContext.jsx:12 | [onlineUsers, setOnlineUsers] | useState(new Map()) |

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/UI/AnnouncementBanner.jsx:67 | } catch (e) { |
| ../client/src/components/UI/AnnouncementBanner.jsx:78 | .catch(err =&gt; { |
| ../client/src/components/UI/AnnouncementBanner.jsx:108 | } catch (e) {} |
| ../client/src/components/UI/ConnectionBanner.jsx:35 | role="status" |
| ../client/src/context/SocketContext.jsx:43 | if (err.message.includes('Authentication error')) { |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/UI/AnnouncementBanner.jsx:63 | localStorage.getItem('nexchat_dismissed_announcements') |
| ../client/src/components/UI/AnnouncementBanner.jsx:72 | api.getPublicAnnouncements() .then(res =&gt; { if (res && Array.isArray(res.announcements)) { setAnnouncements(res.announcements); } }) .catch(err =&gt; { // Silently handle if disabled or offline }) |
| ../client/src/components/UI/AnnouncementBanner.jsx:72 | api.getPublicAnnouncements() .then(res =&gt; { if (res && Array.isArray(res.announcements)) { setAnnouncements(res.announcements); } }) |
| ../client/src/components/UI/AnnouncementBanner.jsx:72 | api.getPublicAnnouncements() |
| ../client/src/components/UI/AnnouncementBanner.jsx:107 | localStorage.setItem('nexchat_dismissed_announcements', JSON.stringify(updated)) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
