# SCREEN-021 · Create channel

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Create channel

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Conversation menu → channel form → submit → selected channel. Cancel closes without saving.

**Evidence** ../client/src/components/Sidebar/CreateChannelModal.jsx:1–153. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-021, FLOW-081 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-019 CreateChannelModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-155 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:56 | motion.div | motion.div | onClick={onClose} | No explicit local guard identified |
| ELEMENT-156 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:64 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-157 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:75 | button | "Close create channel modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-158 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:78 | form | form | onSubmit={handleCreate} | No explicit local guard identified |
| ELEMENT-159 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:83 | input | "e.g. engineering" | onChange={e =&gt; setName(e.target.value)} | required=true |
| ELEMENT-160 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:96 | input | "What's this channel about?" | onChange={e =&gt; setDescription(e.target.value)} | No explicit local guard identified |
| ELEMENT-161 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:113 | motion.div | motion.div | onClick={() =&gt; toggleUser(u.id)} | each users.map / !users.length === 0 / !loading |
| ELEMENT-162 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:142 | button | Cancel | onClick={onClose} | No explicit local guard identified |
| ELEMENT-163 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:143 | motion.button | {submitting ? 'Creating...' : 'Create Channel'} | type="submit" | disabled={!name.trim() &#124;&#124; submitting} |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-019 | ELEMENT-159 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:83 | "e.g. engineering" | type="text" placeholder="e.g. engineering" value={name} required=true | onChange={e =&gt; setName(e.target.value)} | required=true | New channel name → Channel.name. Submitting flag guards create. |
| INPUT-020 | ELEMENT-160 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:96 | "What's this channel about?" | type="text" placeholder="What's this channel about?" value={description} | onChange={e =&gt; setDescription(e.target.value)} | No explicit local guard identified | New channel description → Channel.description. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:12 | [name, setName] | useState('') |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:13 | [description, setDescription] | useState('') |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:14 | [users, setUsers] | useState([]) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:15 | [selectedUsers, setSelectedUsers] | useState(new Set()) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:16 | [loading, setLoading] | useState(true) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:17 | [submitting, setSubmitting] | useState(false) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:22 | .catch(err =&gt; console.error("Failed to load friends", err)) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:23 | .finally(() =&gt; setLoading(false)); |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:34 | e.preventDefault(); |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:35 | if (!name.trim()) return; |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:47 | } catch (err) { |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:108 | {loading ? ( |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:143 | &lt;motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="btn btn-primary" disabled={!name.trim() &#124;&#124; submitting}&gt; |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:20 | api.getFriends(token) .then(data =&gt; setUsers(data)) .catch(err =&gt; console.error("Failed to load friends", err)) .finally(() =&gt; setLoading(false)) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:20 | api.getFriends(token) .then(data =&gt; setUsers(data)) .catch(err =&gt; console.error("Failed to load friends", err)) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:20 | api.getFriends(token) .then(data =&gt; setUsers(data)) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:20 | api.getFriends(token) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:39 | api.createChannel(token, { name, description, members: Array.from(selectedUsers) }) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006, API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-017, API-018, API-019, API-020, API-021, API-022, API-023

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
