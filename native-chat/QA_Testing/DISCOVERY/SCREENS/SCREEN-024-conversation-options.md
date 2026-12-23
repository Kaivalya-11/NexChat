# SCREEN-024 · Conversation options

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Conversation options

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Conversation → header actions → members, notifications or search when eligible. Outside or back closes.

**Evidence** mobile-web/Conversation.jsx:1–125, ../client/src/components/Chat/ChatHeader.jsx:1–156. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-024, FLOW-080 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-006 ChatHeader, COMP-040 ConversationFrame, COMP-041 DayDivider, COMP-042 ConversationHeader, COMP-085 Generated controls and options

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-043 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:75 | button | "Toggle navigation sidebar" | onClick={onToggleSidebar} | No explicit local guard identified |
| ELEMENT-044 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:95 | button | "Search conversation messages" | onClick={onOpenSearch} | No explicit local guard identified |
| ELEMENT-045 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:100 | button | "View channel members" | onClick={onToggleMembers} | channel.isGroup |
| ELEMENT-046 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:105 | button | {channel.isGroup ? "Channel Settings" : "Chat Settings"} | onClick={() =&gt; setShowSettingsModal(true)} | No explicit local guard identified |
| ELEMENT-047 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:115 | button | {channel.isGroup ? "Leave channel" : "Delete chat"} | onClick={() =&gt; { setConfirmConfig({ title: channel.isGroup ? `Leave Channel` : `Delete Chat`, message: channel.isGroup ? `Are you sure you want to leave #${channel.name}?` : `Are you sure you want to delete this chat?`, confirmText: channel.isGroup ? 'Leave' : 'Delete', isDanger: true, onConfirm: () =&gt; removeChannel(channel.id) }); }} | No explicit local guard identified |
| ELEMENT-048 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:137 | ChannelSettingsModal | ChannelSettingsModal | onClose={() =&gt; setShowSettingsModal(false)} | showSettingsModal |
| ELEMENT-292 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:106 | button | "Back to chats" | onClick={back} | No explicit local guard identified |
| ELEMENT-293 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:115 | button | "Conversation options" | onClick={()=&gt;setExpanded(!expanded)} | aria-expanded={expanded} |
| ELEMENT-294 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:118 | div | div | onClick={()=&gt;setExpanded(false)} | expanded |
| ELEMENT-295 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:119 | div | {children} | onClick={e=&gt;{ if(e.target instanceof Element && e.target.closest('button'))setExpanded(false); }} | expanded |
| ELEMENT-472 | COMP-085 | 024 | mobile-web/build.cjs:233 | option | Notifications | Open drawer or start call | Header menu |
| ELEMENT-473 | COMP-085 | 024 | mobile-web/build.cjs:233 | option | Voice call | Open drawer or start call | Direct channel only |
| ELEMENT-474 | COMP-085 | 024 | mobile-web/build.cjs:233 | option | Video call | Open drawer or start call | Direct channel only |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Chat/ChatHeader.jsx:28 | [confirmConfig, setConfirmConfig] | useState(null) |
| ../client/src/components/Chat/ChatHeader.jsx:29 | [showSettingsModal, setShowSettingsModal] | useState(false) |
| mobile-web/Conversation.jsx:80 | [expanded,setExpanded] | useState(false) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-024, API-025, API-026, API-027

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
