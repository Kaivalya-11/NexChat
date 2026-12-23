# SCREEN-056 · Legacy login and registration

Source only, runtime blocked · Native fallback · Android target, iOS not exercised.

**Path** /login

**Access** Unauthenticated branch

**Entry, behavior and exit** Fallback /login → sign in or sign up. Missing details or email alert → correct or retry.

**Evidence** src/app/login.jsx:1–112, app/login.jsx:1–2, src/context/AuthContext.jsx:1–91. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-056 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-065 LoginScreen, COMP-079 AuthProvider

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-365 | COMP-065 | 056 | src/app/login.jsx:51 | TextInput | "Username" | onChangeText={setUsername} | editable={!loading} |
| ELEMENT-366 | COMP-065 | 056 | src/app/login.jsx:57 | TextInput | "Email address" | onChangeText={setEmail} | signUp / editable={!loading} |
| ELEMENT-367 | COMP-065 | 056 | src/app/login.jsx:64 | TextInput | "Password" | onChangeText={setPassword} onSubmitEditing={submit} | editable={!loading} |
| ELEMENT-368 | COMP-065 | 056 | src/app/login.jsx:70 | TouchableOpacity | TouchableOpacity | onPress={submit} | disabled={loading} |
| ELEMENT-369 | COMP-065 | 056 | src/app/login.jsx:75 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { setPassword(''); setSignUp(!signUp); }} | disabled={loading} |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-045 | ELEMENT-365 | 056 | src/app/login.jsx:51 | "Username" | placeholder="Username" value={username} autoCapitalize="none" | onChangeText={setUsername} | editable={!loading} | Native username → auth username. Check login.jsx validation. |
| INPUT-046 | ELEMENT-366 | 056 | src/app/login.jsx:57 | "Email address" | placeholder="Email address" value={email} autoComplete="email" keyboardType="email-address" autoCapitalize="none" | onChangeText={setEmail} | signUp / editable={!loading} | Native registration email → auth email. Format checked before submission. |
| INPUT-047 | ELEMENT-367 | 056 | src/app/login.jsx:64 | "Password" | placeholder="Password" value={password} autoComplete={signUp ? 'new-password' : 'current-password'} secureTextEntry=true | onChangeText={setPassword} onSubmitEditing={submit} | editable={!loading} | Native password → auth password. Masked entry. |

| Source | State | Default or options |
| --- | --- | --- |
| src/app/login.jsx:11 | [signUp, setSignUp] | useState(false) |
| src/app/login.jsx:12 | [username, setUsername] | useState('') |
| src/app/login.jsx:13 | [email, setEmail] | useState('') |
| src/app/login.jsx:14 | [password, setPassword] | useState('') |
| src/app/login.jsx:15 | [loading, setLoading] | useState(false) |
| src/context/AuthContext.jsx:10 | [user, setUser] | useState(null) |
| src/context/AuthContext.jsx:11 | [token, setToken] | useState(null) |
| src/context/AuthContext.jsx:12 | [loading, setLoading] | useState(true) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| src/app/login.jsx:19 | if (loading) return; |
| src/app/login.jsx:20 | const name = username.trim(); |
| src/app/login.jsx:21 | const address = email.trim(); |
| src/app/login.jsx:23 | return Alert.alert('Missing details', 'Please fill in all fields.'); |
| src/app/login.jsx:25 | if (signUp && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) { |
| src/app/login.jsx:26 | return Alert.alert('Invalid email', 'Enter a valid email address.'); |
| src/app/login.jsx:28 | setLoading(true); |
| src/app/login.jsx:36 | } catch (err) { |
| src/app/login.jsx:37 | Alert.alert(signUp ? 'Registration failed' : 'Sign in failed', |
| src/app/login.jsx:40 | setLoading(false); |
| src/app/login.jsx:72 | {signUp ? (loading ? 'Creating account...' : 'Create account') : (loading ? 'Signing in...' : 'Sign in')} |
| src/context/AuthContext.jsx:19 | } catch (e) { |
| src/context/AuthContext.jsx:22 | setLoading(false); |
| src/context/AuthContext.jsx:31 | } catch (e) {} |
| src/context/AuthContext.jsx:40 | } catch (e) {} |
| src/context/AuthContext.jsx:50 | } catch (e) {} |
| src/context/AuthContext.jsx:70 | } catch (err) { |

## Integration evidence

Native layout. Verify hardware back, keyboard avoidance, activity indicators, safe areas and native alerts independently.

| Trigger location | Call or event |
| --- | --- |
| src/app/login.jsx:35 | router.replace('/chat') |
| src/context/AuthContext.jsx:17 | SecureStore.getItemAsync(TOKEN_KEY) |
| src/context/AuthContext.jsx:30 | SecureStore.deleteItemAsync(TOKEN_KEY) |
| src/context/AuthContext.jsx:35 | api.loginUser(username, password) |
| src/context/AuthContext.jsx:39 | SecureStore.setItemAsync(TOKEN_KEY, data.token) |
| src/context/AuthContext.jsx:45 | api.registerUser(userData) |
| src/context/AuthContext.jsx:49 | SecureStore.setItemAsync(TOKEN_KEY, data.token) |
| src/context/AuthContext.jsx:55 | api.updateProfile(token, profileData) |
| src/context/AuthContext.jsx:68 | api.getMe(token) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
