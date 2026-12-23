# SCREEN-036 · Members

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Members

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Group header → members → inspect eligible actions or close. Channel membership determines visibility.

**Evidence** ../client/src/components/Chat/MemberDrawer.jsx:1–278. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-036 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-008 MemberDrawer

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-055 | COMP-008 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:98 | button | "Close members drawer" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-056 | COMP-008 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:112 | select | {nonMembers.map(u =&gt; ( &lt;option key={u.id} value={u.id} style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-ma… | onChange={e =&gt; setSelectedUserId(e.target.value)} | isAdmin |
| ELEMENT-057 | COMP-008 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:133 | button | Add | onClick={handleAddMember} | isAdmin |
| ELEMENT-058 | COMP-008 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:150 | button | Cancel | onClick={() =&gt; setSelectedUserId('')} | isAdmin |
| ELEMENT-059 | COMP-008 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:243 | button | {`Remove member ${member.username}`} | onClick={() =&gt; handleRemoveMember(member.id)} | isAdmin && member.id !== currentUser?.id && member.id !== channel.owner / each membersData.map |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-009 | ELEMENT-056 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:112 | {nonMembers.map(u =&gt; ( &lt;option key={u.id} value={u.id} style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-ma… | value={selectedUserId} | onChange={e =&gt; setSelectedUserId(e.target.value)} | isAdmin | Selected user → channel members. Check membership and role before mutation. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Chat/MemberDrawer.jsx:14 | [allUsers, setAllUsers] | useState([]) |
| ../client/src/components/Chat/MemberDrawer.jsx:15 | [isAdding, setIsAdding] | useState(true) |
| ../client/src/components/Chat/MemberDrawer.jsx:16 | [selectedUserId, setSelectedUserId] | useState('') |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Chat/MemberDrawer.jsx:25 | } catch (err) { |
| ../client/src/components/Chat/MemberDrawer.jsx:43 | } catch (err) { |
| ../client/src/components/Chat/MemberDrawer.jsx:55 | } catch (err) { |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Chat/MemberDrawer.jsx:23 | api.getAllUsers(token) |
| ../client/src/components/Chat/MemberDrawer.jsx:40 | api.removeChannelMember(token, channel.id, userId) |
| ../client/src/components/Chat/MemberDrawer.jsx:42 | socket.emit('channel-updated', { channelId: channel.id }) |
| ../client/src/components/Chat/MemberDrawer.jsx:51 | api.addChannelMember(token, channel.id, selectedUserId) |
| ../client/src/components/Chat/MemberDrawer.jsx:54 | socket.emit('channel-updated', { channelId: channel.id }) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-017, API-018, API-019, API-020, API-021, API-022, API-023

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
