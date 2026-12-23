# SCREEN-060 · Legacy friends

Source only, runtime blocked · Native fallback · Android target, iOS not exercised.

**Path** /chat

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Fallback friends sentinel → choose friend to enter DM or return to list.

**Evidence** src/app/chat.jsx:1–110, src/components/Friends/FriendsView.jsx:1–331. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-060 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-063 ChatScreen, COMP-074 FriendsView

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
| ELEMENT-415 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:120 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; onMessage(item.id)} | No explicit local guard identified |
| ELEMENT-416 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:131 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleRemoveFriend(item.id)} | No explicit local guard identified |
| ELEMENT-417 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:143 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setActiveTab('all')} | No explicit local guard identified |
| ELEMENT-418 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:146 | TouchableOpacity | {requests.incoming.length &gt; 0 && ( &lt;View style={[styles.badge]}&gt; &lt;Text style={[styles.badgeText]}&gt;{requests.inc… | onPress={() =&gt; setActiveTab('requests')} | No explicit local guard identified |
| ELEMENT-419 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:154 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setActiveTab('add')} | No explicit local guard identified |
| ELEMENT-420 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:168 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setActiveTab('add')} | friends.length === 0 / activeTab === 'all' |
| ELEMENT-421 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:184 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleAcceptRequest(r.id)} | each requests.incoming.map / requests.incoming.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-422 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:194 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); handleAcceptRequest(r.id); }} | each requests.incoming.map / requests.incoming.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-423 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:197 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); handleDeclineRequest(r.id); }} | each requests.incoming.map / requests.incoming.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-424 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:210 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleDeclineRequest(r.id)} | each requests.outgoing.map / requests.outgoing.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-425 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:219 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); handleDeclineRequest(r.id); }} | each requests.outgoing.map / requests.outgoing.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-426 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:242 | TextInput | "Search by username…" | onChangeText={setSearchQuery} | activeTab === 'add' |
| ELEMENT-427 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:254 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleSendRequest(u.id)} | each searchResults.map / !loading && searchResults.length &gt; 0 / activeTab === 'add' |
| ELEMENT-428 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:263 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); handleSendRequest(u.id); }} | each searchResults.map / !loading && searchResults.length &gt; 0 / activeTab === 'add' |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-044 | ELEMENT-357 | 057, 058, 059, 060 | src/app/chat.jsx:82 | {{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} | placeholder={{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} value={value} autoFocus=true | onChangeText={setValue} | panel | Panel-specific value → local search, channel name or statusText. |
| INPUT-049 | ELEMENT-426 | 060 | src/components/Friends/FriendsView.jsx:242 | "Search by username…" | placeholder="Search by username…" value={searchQuery} | onChangeText={setSearchQuery} | activeTab === 'add' | Legacy friend search → user query. |

| Source | State | Default or options |
| --- | --- | --- |
| src/app/chat.jsx:19 | [panel, setPanel] | useState(null) |
| src/app/chat.jsx:20 | [value, setValue] | useState('') |
| src/app/chat.jsx:21 | [busy, setBusy] | useState(false) |
| src/components/Friends/FriendsView.jsx:11 | [activeTab, setActiveTab] | useState('all') |
| src/components/Friends/FriendsView.jsx:12 | [friends, setFriends] | useState([]) |
| src/components/Friends/FriendsView.jsx:13 | [requests, setRequests] | useState({ incoming: [], outgoing: [] }) |
| src/components/Friends/FriendsView.jsx:14 | [searchQuery, setSearchQuery] | useState('') |
| src/components/Friends/FriendsView.jsx:15 | [searchResults, setSearchResults] | useState([]) |
| src/components/Friends/FriendsView.jsx:16 | [loading, setLoading] | useState(false) |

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
| src/components/Friends/FriendsView.jsx:22 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:31 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:44 | if (activeTab === 'add' && searchQuery.trim().length &gt; 0) { |
| src/components/Friends/FriendsView.jsx:46 | setLoading(true); |
| src/components/Friends/FriendsView.jsx:50 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:53 | setLoading(false); |
| src/components/Friends/FriendsView.jsx:65 | Alert.alert('Request sent!'); |
| src/components/Friends/FriendsView.jsx:66 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:67 | Alert.alert('Failed to send request', err.message &#124;&#124; 'Failed to send request'); |
| src/components/Friends/FriendsView.jsx:75 | Alert.alert('Friend request accepted'); |
| src/components/Friends/FriendsView.jsx:76 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:77 | Alert.alert('Failed to accept request', err.message &#124;&#124; 'Failed to accept request'); |
| src/components/Friends/FriendsView.jsx:85 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:86 | Alert.alert('Failed to decline request', err.message &#124;&#124; 'Failed to decline request'); |
| src/components/Friends/FriendsView.jsx:91 | const ok = Alert.alert( |
| src/components/Friends/FriendsView.jsx:100 | Alert.alert('Friend removed'); |
| src/components/Friends/FriendsView.jsx:101 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:102 | Alert.alert('Failed to remove friend', err.message &#124;&#124; 'Failed to remove friend'); |
| src/components/Friends/FriendsView.jsx:148 | {requests.incoming.length &gt; 0 && ( |
| src/components/Friends/FriendsView.jsx:180 | {requests.incoming.length &gt; 0 && ( |
| src/components/Friends/FriendsView.jsx:206 | {requests.outgoing.length &gt; 0 && ( |
| src/components/Friends/FriendsView.jsx:250 | {!loading && searchResults.length &gt; 0 && ( |
| src/components/Friends/FriendsView.jsx:270 | {!loading && searchQuery.trim().length &gt; 0 && searchResults.length === 0 && ( |

## Integration evidence

Native layout. Verify hardware back, keyboard avoidance, activity indicators, safe areas and native alerts independently.

| Trigger location | Call or event |
| --- | --- |
| src/app/chat.jsx:45 | api.getOrCreateDM(token, friendId) |
| src/app/chat.jsx:46 | api.createChannel(token, { name: value.trim(), description: '', members: [] }) |
| src/app/chat.jsx:63 | api.getChannelDetails(token, id) |
| src/components/Friends/FriendsView.jsx:20 | api.getFriends(token) |
| src/components/Friends/FriendsView.jsx:29 | api.getFriendRequests(token) |
| src/components/Friends/FriendsView.jsx:48 | api.searchUsersForFriends(token, searchQuery) |
| src/components/Friends/FriendsView.jsx:64 | api.sendFriendRequest(token, userId) |
| src/components/Friends/FriendsView.jsx:73 | api.acceptFriendRequest(token, requestId) |
| src/components/Friends/FriendsView.jsx:83 | api.declineFriendRequest(token, requestId) |
| src/components/Friends/FriendsView.jsx:98 | api.removeFriend(token, friendId) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-017, API-018, API-019, API-020, API-021, API-022, API-023

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
