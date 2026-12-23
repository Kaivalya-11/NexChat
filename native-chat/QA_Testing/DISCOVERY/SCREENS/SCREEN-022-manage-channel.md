# SCREEN-022 · Manage channel

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Manage channel

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Conversation menu → Manage group → load details. Owner/admin/member capabilities differ. Save, manage members or confirm restricted operations. Close to leave.

**Evidence** ../client/src/components/Sidebar/ChannelSettingsModal.jsx:1–705. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-022, FLOW-074 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-018 ChannelSettingsModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-140 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:201 | motion.div | {/* Confirmation Modal */} | onClick={onClose} | No explicit local guard identified |
| ELEMENT-141 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:220 | motion.div | {/* Modal Header */} {/* Tab Selector for Group Channels */} {isGroup && ( &lt;div style={{ display: 'flex', borderBottom: '1p… | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-142 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:271 | button | "Close settings modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-143 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:295 | button | General Info | onClick={() =&gt; setActiveTab('general')} | isGroup |
| ELEMENT-144 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:311 | button | Members ( {details?.members?.length &#124;&#124; channel.members?.length &#124;&#124; 0} ) | onClick={() =&gt; setActiveTab('members')} | isGroup |
| ELEMENT-145 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:400 | button | Delete Direct Message Chat | onClick={handleDeleteOrLeave} | !isGroup / !error / !loading |
| ELEMENT-146 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:429 | form | {isAdmin && ( &lt;div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}&gt; &lt;button type="submit" disabled={sa… | onSubmit={handleSaveDetails} | activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-147 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:436 | input | input | onChange={(e) =&gt; setChannelName(e.target.value)} | activeTab === 'general' / !!isGroup / !error / !loading / disabled={!isAdmin} |
| ELEMENT-148 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:458 | textarea | "Add channel topic or description..." | onChange={(e) =&gt; setChannelDesc(e.target.value)} | activeTab === 'general' / !!isGroup / !error / !loading / disabled={!isAdmin} |
| ELEMENT-149 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:480 | button | {savingDetails ? 'Saving...' : 'Save Changes'} | type="submit" | isAdmin / activeTab === 'general' / !!isGroup / !error / !loading / disabled={savingDetails} |
| ELEMENT-150 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:514 | button | {isOwner ? 'Delete Channel' : 'Leave Channel'} | onClick={handleDeleteOrLeave} | activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-151 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:553 | select | {availableUsers.map(u =&gt; ( &lt;option key={u.id} value={u.id}&gt;@{u.username}&lt;/option&gt; ))} | onChange={(e) =&gt; setSelectedAddUserId(e.target.value)} | isAdmin && availableUsers.length &gt; 0 / !activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-152 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:572 | button | Add | onClick={handleAddMember} | isAdmin && availableUsers.length &gt; 0 / !activeTab === 'general' / !!isGroup / !error / !loading / disabled={!selectedAddUserId &#124;&#124; addingMember} |
| ELEMENT-153 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:649 | button | {memberIsAdmin ? 'Demote' : 'Make Admin'} | onClick={() =&gt; handleToggleAdmin(m.id, memberIsAdmin)} | isAdmin && !isCurrent && !memberIsOwner / each (details?.members &#124;&#124; []).map / !activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-154 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:664 | button | "Remove Member" | onClick={() =&gt; handleRemoveMember(m.id, m.username)} | isAdmin && !isCurrent && !memberIsOwner / each (details?.members &#124;&#124; []).map / !activeTab === 'general' / !!isGroup / !error / !loading |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-016 | ELEMENT-147 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:436 | input | type="text" value={channelName} | onChange={(e) =&gt; setChannelName(e.target.value)} | activeTab === 'general' / !!isGroup / !error / !loading / disabled={!isAdmin} | Channel name → Channel.name. Owner/admin access depends on selected channel. |
| INPUT-017 | ELEMENT-148 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:458 | "Add channel topic or description..." | placeholder="Add channel topic or description..." value={channelDesc} | onChange={(e) =&gt; setChannelDesc(e.target.value)} | activeTab === 'general' / !!isGroup / !error / !loading / disabled={!isAdmin} | Channel description → Channel.description. |
| INPUT-018 | ELEMENT-151 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:553 | {availableUsers.map(u =&gt; ( &lt;option key={u.id} value={u.id}&gt;@{u.username}&lt;/option&gt; ))} | value={selectedAddUserId} | onChange={(e) =&gt; setSelectedAddUserId(e.target.value)} | isAdmin && availableUsers.length &gt; 0 / !activeTab === 'general' / !!isGroup / !error / !loading | Picked ID → Channel.members. Excludes current members via availableUsers. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:30 | [activeTab, setActiveTab] | useState('general') |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:33 | [details, setDetails] | useState(null) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:34 | [loading, setLoading] | useState(true) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:35 | [error, setError] | useState(null) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:38 | [channelName, setChannelName] | useState(channel?.name &#124;&#124; '') |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:39 | [channelDesc, setChannelDesc] | useState(channel?.description &#124;&#124; '') |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:40 | [savingDetails, setSavingDetails] | useState(false) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:41 | [saveSuccess, setSaveSuccess] | useState(false) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:44 | [availableUsers, setAvailableUsers] | useState([]) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:45 | [selectedAddUserId, setSelectedAddUserId] | useState('') |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:46 | [addingMember, setAddingMember] | useState(false) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:49 | [confirmConfig, setConfirmConfig] | useState(null) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:58 | setLoading(true); |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:59 | setError(null); |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:72 | } catch (uErr) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:76 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:78 | setError(err.message &#124;&#124; 'Failed to load settings'); |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:80 | setLoading(false); |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:90 | if (e) e.preventDefault(); |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:91 | if (!channelName.trim()) return; |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:96 | name: channelName.trim(), |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:97 | description: channelDesc.trim() |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:105 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:124 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:146 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:166 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:188 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:332 | {loading ? ( |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:543 | {isAdmin && availableUsers.length &gt; 0 && ( |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:60 | api.getChannelDetails(token, channel.id) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:68 | api.getFriends(token) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:95 | api.updateChannel(token, channel.id, { name: channelName.trim(), description: channelDesc.trim() }) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:103 | socket.emit('channel-updated', { channelId: channel.id }) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:117 | api.addChannelMember(token, channel.id, selectedAddUserId) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:122 | socket.emit('channel-updated', { channelId: channel.id }) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:140 | api.removeChannelMember(token, channel.id, targetUserId) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:144 | socket.emit('channel-updated', { channelId: channel.id }) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:164 | socket.emit('channel-updated', { channelId: channel.id }) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006, API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
