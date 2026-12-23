# SCREEN-002 · Sign In

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Sign In

**Access** Unauthenticated branch

**Entry, behavior and exit** Signed out → enter username and password → submit → home or inline error. Toggle to registration. Remember username does not store the password in the mobile transform.

**Evidence** ../client/src/components/Auth/AuthModal.jsx:1–367, ../client/src/context/AuthContext.jsx:1–73. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-002, FLOW-071 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-003 AuthModal, COMP-035 AuthProvider

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-010 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:179 | form | {!isLogin && ( &lt;motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0,… | onSubmit={handleSubmit} | No explicit local guard identified |
| ELEMENT-011 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:197 | input | "Username" | onChange={e =&gt; setUsername(e.target.value)} | required=true |
| ELEMENT-012 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:226 | input | "user@example.com" | onChange={e =&gt; setEmail(e.target.value)} | !isLogin / required={!isLogin} |
| ELEMENT-013 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:255 | input | "••••••••••••" | onChange={e =&gt; setPassword(e.target.value)} | required=true |
| ELEMENT-014 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:270 | div | div | onClick={() =&gt; setBindTerminal(!bindTerminal)} | No explicit local guard identified |
| ELEMENT-015 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:300 | button | button | type="submit" | disabled={loading} |
| ELEMENT-016 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:336 | button | {isLogin ? "Don't have an account? Sign up" : "Already have an account? Log in"} | onClick={() =&gt; setIsLogin(!isLogin)} | No explicit local guard identified |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-001 | ELEMENT-011 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:197 | "Username" | type="text" placeholder="Username" value={username} required=true | onChange={e =&gt; setUsername(e.target.value)} | required=true | auth username → User.username. Required on submit. Remember username is optional local state. Mobile login trims. |
| INPUT-002 | ELEMENT-012 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:226 | "user@example.com" | type="email" placeholder="user@example.com" value={email} required={!isLogin} | onChange={e =&gt; setEmail(e.target.value)} | !isLogin / required={!isLogin} | Registration email → User.email. Registration only, required. Server rejects missing credentials. |
| INPUT-003 | ELEMENT-013 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:255 | "••••••••••••" | type="password" placeholder="••••••••••••" value={password} required=true | onChange={e =&gt; setPassword(e.target.value)} | required=true | Password → auth password. Required. No password storage through mobile remember switch. Credential representation excluded. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Auth/AuthModal.jsx:16 | [isLogin, setIsLogin] | useState(true) |
| ../client/src/components/Auth/AuthModal.jsx:17 | [username, setUsername] | useState(localStorage.getItem('saved_chat_username') &#124;&#124; '') |
| ../client/src/components/Auth/AuthModal.jsx:18 | [password, setPassword] | useState(localStorage.getItem('saved_chat_password') &#124;&#124; '') |
| ../client/src/components/Auth/AuthModal.jsx:19 | [email, setEmail] | useState('') |
| ../client/src/components/Auth/AuthModal.jsx:20 | [error, setError] | useState('') |
| ../client/src/components/Auth/AuthModal.jsx:21 | [loading, setLoading] | useState(false) |
| ../client/src/components/Auth/AuthModal.jsx:22 | [focusedInput, setFocusedInput] | useState(null) |
| ../client/src/components/Auth/AuthModal.jsx:23 | [bindTerminal, setBindTerminal] | useState(false) |
| ../client/src/context/AuthContext.jsx:7 | [user, setUser] | useState(null) |
| ../client/src/context/AuthContext.jsx:8 | [token, setToken] | useState(() =&gt; { if (typeof window !== 'undefined') { return localStorage.getItem('chat_token') &#124;&#124; null; } return null; }) |
| ../client/src/context/AuthContext.jsx:14 | [loading, setLoading] | useState(true) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Auth/AuthModal.jsx:26 | e.preventDefault(); |
| ../client/src/components/Auth/AuthModal.jsx:27 | setError(''); |
| ../client/src/components/Auth/AuthModal.jsx:28 | setLoading(true); |
| ../client/src/components/Auth/AuthModal.jsx:42 | } catch (err) { |
| ../client/src/components/Auth/AuthModal.jsx:43 | setError(err.message); |
| ../client/src/components/Auth/AuthModal.jsx:45 | setLoading(false); |
| ../client/src/components/Auth/AuthModal.jsx:314 | cursor: loading ? 'not-allowed' : 'pointer', |
| ../client/src/components/Auth/AuthModal.jsx:323 | if (!loading) e.currentTarget.style.backgroundColor = '#6366F1'; |
| ../client/src/components/Auth/AuthModal.jsx:326 | if (!loading) e.currentTarget.style.backgroundColor = '#6366F1'; |
| ../client/src/components/Auth/AuthModal.jsx:330 | &lt;span&gt;{loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}&lt;/span&gt; |
| ../client/src/context/AuthContext.jsx:30 | } catch (err) { |
| ../client/src/context/AuthContext.jsx:35 | setLoading(false); |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Auth/AuthModal.jsx:17 | localStorage.getItem('saved_chat_username') |
| ../client/src/components/Auth/AuthModal.jsx:18 | localStorage.getItem('saved_chat_password') |
| ../client/src/components/Auth/AuthModal.jsx:36 | localStorage.setItem('saved_chat_username', username) |
| ../client/src/components/Auth/AuthModal.jsx:37 | localStorage.setItem('saved_chat_password', password) |
| ../client/src/components/Auth/AuthModal.jsx:39 | localStorage.removeItem('saved_chat_username') |
| ../client/src/components/Auth/AuthModal.jsx:40 | localStorage.removeItem('saved_chat_password') |
| ../client/src/context/AuthContext.jsx:10 | localStorage.getItem('chat_token') |
| ../client/src/context/AuthContext.jsx:20 | localStorage.removeItem('chat_token') |
| ../client/src/context/AuthContext.jsx:28 | api.getMe(token) |
| ../client/src/context/AuthContext.jsx:41 | api.loginUser(username, password) |
| ../client/src/context/AuthContext.jsx:45 | localStorage.setItem('chat_token', data.token) |
| ../client/src/context/AuthContext.jsx:50 | api.registerUser(userData) |
| ../client/src/context/AuthContext.jsx:54 | localStorage.setItem('chat_token', data.token) |
| ../client/src/context/AuthContext.jsx:59 | api.updateProfile(token, profileData) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
