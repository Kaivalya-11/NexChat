# SCREEN-062 · Shared friends view

Source only, normal entry unverified · Shared source only or alternate · Android target, iOS not exercised.

**Path** Alternate or removed

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Shared channel sentinel friends. Normal mobile navigation uses the separate workspace Friends implementation.

**Evidence** ../client/src/components/Friends/FriendsView.jsx:1–366. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-062 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-017 FriendsView

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-130 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:121 | button | All Friends | onClick={() =&gt; setActiveTab('all')} | No explicit local guard identified |
| ELEMENT-131 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:127 | button | Requests {requests.incoming.length &gt; 0 && ( &lt;span style={{ position: 'absolute', top: '-4px', right: '-4px', backgroundC… | onClick={() =&gt; setActiveTab('requests')} | No explicit local guard identified |
| ELEMENT-132 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:138 | button | Add Friend | onClick={() =&gt; setActiveTab('add')} | No explicit local guard identified |
| ELEMENT-133 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:157 | button | Find people on NexChat to start connecting. | onClick={() =&gt; setActiveTab('add')} | friends.length === 0 / activeTab === 'all' |
| ELEMENT-134 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:180 | button | {`Remove friend ${f.username}`} | onClick={() =&gt; handleRemoveFriend(f.id)} | each friends.map / !friends.length === 0 / activeTab === 'all' |
| ELEMENT-135 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:217 | button | {`Accept friend request from ${r.user.username}`} | onClick={() =&gt; handleAcceptRequest(r.id)} | each requests.incoming.map / requests.incoming.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-136 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:225 | button | {`Decline friend request from ${r.user.username}`} | onClick={() =&gt; handleDeclineRequest(r.id)} | each requests.incoming.map / requests.incoming.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-137 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:258 | button | {`Cancel friend request to ${r.user.username}`} | onClick={() =&gt; handleDeclineRequest(r.id)} | each requests.outgoing.map / requests.outgoing.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-138 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:294 | input | "Search by username" | onChange={e =&gt; setSearchQuery(e.target.value)} | activeTab === 'add' |
| ELEMENT-139 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:323 | button | Send Request | onClick={() =&gt; handleSendRequest(u.id)} | each searchResults.map / !loading && searchResults.length &gt; 0 / activeTab === 'add' |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-015 | ELEMENT-138 | 062 | ../client/src/components/Friends/FriendsView.jsx:294 | "Search by username" | type="text" placeholder="Search by username..." value={searchQuery} | onChange={e =&gt; setSearchQuery(e.target.value)} | activeTab === 'add' | Search by username. Shared alternate friends view. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Friends/FriendsView.jsx:10 | [activeTab, setActiveTab] | useState('all') |
| ../client/src/components/Friends/FriendsView.jsx:11 | [friends, setFriends] | useState([]) |
| ../client/src/components/Friends/FriendsView.jsx:12 | [requests, setRequests] | useState({ incoming: [], outgoing: [] }) |
| ../client/src/components/Friends/FriendsView.jsx:13 | [searchQuery, setSearchQuery] | useState('') |
| ../client/src/components/Friends/FriendsView.jsx:14 | [searchResults, setSearchResults] | useState([]) |
| ../client/src/components/Friends/FriendsView.jsx:15 | [loading, setLoading] | useState(false) |
| ../client/src/components/Friends/FriendsView.jsx:16 | [toast, setToast] | useState(null) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Friends/FriendsView.jsx:27 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:36 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:47 | if (activeTab === 'add' && searchQuery.trim().length &gt; 0) { |
| ../client/src/components/Friends/FriendsView.jsx:49 | setLoading(true); |
| ../client/src/components/Friends/FriendsView.jsx:53 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:56 | setLoading(false); |
| ../client/src/components/Friends/FriendsView.jsx:70 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:80 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:89 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:100 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:132 | {requests.incoming.length &gt; 0 && ( |
| ../client/src/components/Friends/FriendsView.jsx:197 | {requests.incoming.length &gt; 0 && ( |
| ../client/src/components/Friends/FriendsView.jsx:239 | {requests.outgoing.length &gt; 0 && ( |
| ../client/src/components/Friends/FriendsView.jsx:306 | {!loading && searchResults.length &gt; 0 && ( |
| ../client/src/components/Friends/FriendsView.jsx:331 | {!loading && searchQuery.trim().length &gt; 0 && searchResults.length === 0 && ( |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Friends/FriendsView.jsx:25 | api.getFriends(token) |
| ../client/src/components/Friends/FriendsView.jsx:34 | api.getFriendRequests(token) |
| ../client/src/components/Friends/FriendsView.jsx:51 | api.searchUsersForFriends(token, searchQuery) |
| ../client/src/components/Friends/FriendsView.jsx:67 | api.sendFriendRequest(token, userId) |
| ../client/src/components/Friends/FriendsView.jsx:77 | api.acceptFriendRequest(token, requestId) |
| ../client/src/components/Friends/FriendsView.jsx:87 | api.declineFriendRequest(token, requestId) |
| ../client/src/components/Friends/FriendsView.jsx:97 | api.removeFriend(token, friendId) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-017, API-018, API-019, API-020, API-021, API-022, API-023

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
