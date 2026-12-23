# SCREEN-029 · Share contact

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Share contact

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Attachment menu → Contact → select contact or close. Verify eligible users before sharing.

**Evidence** ../client/src/components/Chat/ContactModal.jsx:1–111. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-029 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-007 ContactModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-049 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:35 | button | "Close contact modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-050 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:42 | input | "Search users..." | onChange={e =&gt; setContactSearch(e.target.value)} | No explicit local guard identified |
| ELEMENT-051 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:55 | div | div | onClick={() =&gt; onSendContact({ name: u.username, email: u.email, avatar: u.avatar, userId: u.id, phone: u.phone &#124;&#124; '+1 (555) 019-2834' })} | each usersList .filter(u =&gt; u.id !== user.id && u.username.toLowerCase().includes(contactSearch.toLowerCase())) .map |
| ELEMENT-052 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:84 | input | "Full Name" | onChange={e =&gt; setCustomContactName(e.target.value)} | No explicit local guard identified |
| ELEMENT-053 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:91 | input | "Phone Number / Email" | onChange={e =&gt; setCustomContactPhone(e.target.value)} | No explicit local guard identified |
| ELEMENT-054 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:98 | button | Send Custom Contact | onClick={() =&gt; onSendContact({ name: customContactName.trim(), phone: customContactPhone.trim() &#124;&#124; '+1 (555) 000-0000' })} | disabled={!customContactName.trim()} |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-006 | ELEMENT-050 | 029 | ../client/src/components/Chat/ContactModal.jsx:42 | "Search users..." | type="text" placeholder="Search users..." value={contactSearch} | onChange={e =&gt; setContactSearch(e.target.value)} | No explicit local guard identified | Local contact list filter after GET auth/users. Not persisted. |
| INPUT-007 | ELEMENT-052 | 029 | ../client/src/components/Chat/ContactModal.jsx:84 | "Full Name" | type="text" placeholder="Full Name" value={customContactName} | onChange={e =&gt; setCustomContactName(e.target.value)} | No explicit local guard identified | Custom contact name → contact message payload. Verify serialization. |
| INPUT-008 | ELEMENT-053 | 029 | ../client/src/components/Chat/ContactModal.jsx:91 | "Phone Number / Email" | type="text" placeholder="Phone Number / Email" value={customContactPhone} | onChange={e =&gt; setCustomContactPhone(e.target.value)} | No explicit local guard identified | Custom phone/email → contact payload. No native address-book access inferred. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Chat/ContactModal.jsx:9 | [usersList, setUsersList] | useState([]) |
| ../client/src/components/Chat/ContactModal.jsx:10 | [contactSearch, setContactSearch] | useState('') |
| ../client/src/components/Chat/ContactModal.jsx:11 | [customContactName, setCustomContactName] | useState('') |
| ../client/src/components/Chat/ContactModal.jsx:12 | [customContactPhone, setCustomContactPhone] | useState('') |

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Chat/ContactModal.jsx:18 | .catch(err =&gt; console.error('Error fetching users:', err)); |
| ../client/src/components/Chat/ContactModal.jsx:53 | .filter(u =&gt; u.id !== user.id && u.username.toLowerCase().includes(contactSearch.toLowerCase())) |
| ../client/src/components/Chat/ContactModal.jsx:101 | disabled={!customContactName.trim()} |
| ../client/src/components/Chat/ContactModal.jsx:102 | onClick={() =&gt; onSendContact({ name: customContactName.trim(), phone: customContactPhone.trim() &#124;&#124; '+1 (555) 000-0000' })} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Chat/ContactModal.jsx:16 | api.getAllUsers(token) .then(data =&gt; setUsersList(data &#124;&#124; [])) .catch(err =&gt; console.error('Error fetching users:', err)) |
| ../client/src/components/Chat/ContactModal.jsx:16 | api.getAllUsers(token) .then(data =&gt; setUsersList(data &#124;&#124; [])) |
| ../client/src/components/Chat/ContactModal.jsx:16 | api.getAllUsers(token) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006, API-017, API-018, API-019, API-020, API-021, API-022, API-023, API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
