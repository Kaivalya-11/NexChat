# SCREEN-057 · Legacy channel list

Source only, runtime blocked · Native fallback · Android target, iOS not exercised.

**Path** /chat

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Fallback /chat → redirect without token, loading without user, otherwise sidebar when no channel selected.

**Evidence** src/app/chat.jsx:1–110, app/chat.jsx:1–2, src/components/Sidebar/Sidebar.jsx:1–227. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-057 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-063 ChatScreen, COMP-077 Sidebar

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-357 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:82 | TextInput | {{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} | onChangeText={setValue} | panel |
| ELEMENT-358 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:86 | Button | "Save" | onPress={submit} | panel !== 'search' / panel / disabled={busy &#124;&#124; !value.trim()} |
| ELEMENT-359 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:87 | Button | "Close" | onPress={() =&gt; open(null)} | panel |
| ELEMENT-360 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:93 | Sidebar | Sidebar | onOpenProfile={account} onOpenSettings={account} onSelectChannel={() =&gt; open(null)} | !id |
| ELEMENT-361 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:96 | Button | "Back to conversations" | onPress={back} | id === 'friends' / !!id |
| ELEMENT-362 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:97 | FriendsView | FriendsView | onMessage={enter} | id === 'friends' / !!id |
| ELEMENT-363 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:101 | ChatHeader | ChatHeader | onToggleSidebar={back} onOpenSearch={() =&gt; open('search')} onToggleMembers={members} | channels.some(channel =&gt; channel.id === id) / !id === 'friends' / !!id |
| ELEMENT-364 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:105 | Button | "Back to conversations" | onPress={back} | !channels.some(channel =&gt; channel.id === id) / !id === 'friends' / !!id |
| ELEMENT-430 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:51 | TouchableOpacity | {hasUnread && ( &lt;View style={[styles.unreadBadge]}&gt; &lt;Text style={[styles.unreadText]}&gt;{unreadCounts[item.id]}&lt;/… | onPress={() =&gt; handleSelect(item.id)} | No explicit local guard identified |
| ELEMENT-431 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:64 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); onOpenSettings(); }} | isActive |
| ELEMENT-432 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:77 | TouchableOpacity | {hasUnread && ( &lt;View style={[styles.unreadBadge]}&gt; &lt;Text style={[styles.unreadText]}&gt;{unreadCounts[item.id]}&lt;/… | onPress={() =&gt; handleSelect(item.id)} | No explicit local guard identified |
| ELEMENT-433 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:93 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); onOpenSettings(); }} | isActive |
| ELEMENT-434 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:110 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleSelect('friends')} | No explicit local guard identified |
| ELEMENT-435 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:116 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; onCreate()} | No explicit local guard identified |
| ELEMENT-436 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:123 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; onCreate()} | groupChannels.length === 0 |
| ELEMENT-437 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:135 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleSelect('friends')} | No explicit local guard identified |
| ELEMENT-438 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:142 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleSelect('friends')} | dmChannels.length === 0 |
| ELEMENT-439 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:153 | TouchableOpacity | TouchableOpacity | onPress={onOpenProfile} | No explicit local guard identified |
| ELEMENT-440 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:162 | TouchableOpacity | TouchableOpacity | onPress={onOpenSettings} | No explicit local guard identified |
| ELEMENT-441 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:167 | TouchableOpacity | TouchableOpacity | onPress={logout} | No explicit local guard identified |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-044 | ELEMENT-357 | 057, 058, 059, 060 | src/app/chat.jsx:82 | {{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} | placeholder={{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} value={value} autoFocus=true | onChangeText={setValue} | panel | Panel-specific value → local search, channel name or statusText. |

| Source | State | Default or options |
| --- | --- | --- |
| src/app/chat.jsx:19 | [panel, setPanel] | useState(null) |
| src/app/chat.jsx:20 | [value, setValue] | useState('') |
| src/app/chat.jsx:21 | [busy, setBusy] | useState(false) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| src/app/chat.jsx:41 | if (busy) return; |
| src/app/chat.jsx:42 | setBusy(true); |
| src/app/chat.jsx:46 | : await api.createChannel(token, { name: value.trim(), description: '', members: [] }); |
| src/app/chat.jsx:50 | } catch (error) { |
| src/app/chat.jsx:51 | Alert.alert('Could not open conversation', error.message); |
| src/app/chat.jsx:53 | setBusy(false); |
| src/app/chat.jsx:57 | const account = () =&gt; Alert.alert(user.username, user.statusText &#124;&#124; user.status &#124;&#124; 'Signed in', [ |
| src/app/chat.jsx:64 | Alert.alert('Members', data.members.map(member =&gt; member.username &#124;&#124; member).join('\n')); |
| src/app/chat.jsx:65 | } catch (error) { |
| src/app/chat.jsx:66 | Alert.alert('Could not load members', error.message); |
| src/app/chat.jsx:72 | await updateProfile( { statusText: value.trim() }); |
| src/app/chat.jsx:74 | } catch (error) { |
| src/app/chat.jsx:75 | Alert.alert('Could not update status', error.message); |
| src/app/chat.jsx:86 | {panel !== 'search' && &lt;Button title="Save" disabled={busy &#124;&#124; !value.trim()} onPress={submit} /&gt;} |

## Integration evidence

Native layout. Verify hardware back, keyboard avoidance, activity indicators, safe areas and native alerts independently.

| Trigger location | Call or event |
| --- | --- |
| src/app/chat.jsx:45 | api.getOrCreateDM(token, friendId) |
| src/app/chat.jsx:46 | api.createChannel(token, { name: value.trim(), description: '', members: [] }) |
| src/app/chat.jsx:63 | api.getChannelDetails(token, id) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006, API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
