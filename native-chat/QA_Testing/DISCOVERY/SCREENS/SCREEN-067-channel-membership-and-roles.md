# SCREEN-067 · Channel membership and roles

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Channel membership and roles

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Management member list → invite, remove, grant or revoke when permitted. Verify server rejection after role changes.

**Evidence** ../client/src/components/Sidebar/ChannelSettingsModal.jsx:500–705. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-067, FLOW-074 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-018 ChannelSettingsModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-150 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:514 | button | {isOwner ? 'Delete Channel' : 'Leave Channel'} | onClick={handleDeleteOrLeave} | activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-151 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:553 | select | {availableUsers.map(u =&gt; ( &lt;option key={u.id} value={u.id}&gt;@{u.username}&lt;/option&gt; ))} | onChange={(e) =&gt; setSelectedAddUserId(e.target.value)} | isAdmin && availableUsers.length &gt; 0 / !activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-152 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:572 | button | Add | onClick={handleAddMember} | isAdmin && availableUsers.length &gt; 0 / !activeTab === 'general' / !!isGroup / !error / !loading / disabled={!selectedAddUserId &#124;&#124; addingMember} |
| ELEMENT-153 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:649 | button | {memberIsAdmin ? 'Demote' : 'Make Admin'} | onClick={() =&gt; handleToggleAdmin(m.id, memberIsAdmin)} | isAdmin && !isCurrent && !memberIsOwner / each (details?.members &#124;&#124; []).map / !activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-154 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:664 | button | "Remove Member" | onClick={() =&gt; handleRemoveMember(m.id, m.username)} | isAdmin && !isCurrent && !memberIsOwner / each (details?.members &#124;&#124; []).map / !activeTab === 'general' / !!isGroup / !error / !loading |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-018 | ELEMENT-151 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:553 | {availableUsers.map(u =&gt; ( &lt;option key={u.id} value={u.id}&gt;@{u.username}&lt;/option&gt; ))} | value={selectedAddUserId} | onChange={(e) =&gt; setSelectedAddUserId(e.target.value)} | isAdmin && availableUsers.length &gt; 0 / !activeTab === 'general' / !!isGroup / !error / !loading | Picked ID → Channel.members. Excludes current members via availableUsers. |

| Source | State | Default or options |
| --- | --- | --- |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:543 | {isAdmin && availableUsers.length &gt; 0 && ( |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
