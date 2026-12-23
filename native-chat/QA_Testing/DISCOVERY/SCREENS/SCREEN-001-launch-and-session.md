# SCREEN-001 · Launch and session

Source only, runtime blocked · Host · Android target, iOS not exercised.

**Path** Root

**Access** Bootstrap, token state unresolved

**Entry, behavior and exit** Startup → native module gate → cached session or authentication. Back exits at root. Renderer loss remounts the WebView. Saved login errors use a native alert.

**Evidence** src/app/_layout.jsx:1–38, src/components/MobileClient.jsx:1–87, mobile-web/entry.jsx:1–31, ../client/src/App.jsx:1–191, ../client/src/context/AuthContext.jsx:1–73. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-001, FLOW-071 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-001 ChatLayout, COMP-002 App, COMP-035 AuthProvider, COMP-059 entry.jsx, COMP-061 RootLayout, COMP-062 LegacyLayout, COMP-075 MobileClient

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-001 | COMP-001 | 001 | ../client/src/App.jsx:74 | Sidebar | Sidebar | onOpenProfile={() =&gt; setIsProfileModalOpen(true)} onOpenSearch={() =&gt; setIsSearchModalOpen(true)} onOpenSettings={() =&gt; setIsSettingsModalOpen(true)} onToggleTheme={toggleTheme} onSelectChannel={() =&gt; setIsSidebarOpen(false)} | No explicit local guard identified |
| ELEMENT-002 | COMP-001 | 001 | ../client/src/App.jsx:86 | motion.div | motion.div | onClick={() =&gt; setIsSidebarOpen(false)} | isSidebarOpen |
| ELEMENT-003 | COMP-001 | 001 | ../client/src/App.jsx:104 | ChatHeader | ChatHeader | onToggleSidebar={() =&gt; setIsSidebarOpen(!isSidebarOpen)} onToggleMembers={() =&gt; setIsMemberDrawerOpen(!isMemberDrawerOpen)} onOpenSearch={() =&gt; setIsSearchModalOpen(true)} onToggleNotifications={() =&gt; setIsNotificationDrawerOpen(!isNotificationDrawerOpen)} | activeChannelId / !activeChannelId === 'friends' |
| ELEMENT-004 | COMP-001 | 001 | ../client/src/App.jsx:117 | MemberDrawer | MemberDrawer | onClose={() =&gt; setIsMemberDrawerOpen(false)} | isMemberDrawerOpen / activeChannelId / !activeChannelId === 'friends' |
| ELEMENT-005 | COMP-001 | 001 | ../client/src/App.jsx:121 | NotificationDrawer | NotificationDrawer | onClose={() =&gt; setIsNotificationDrawerOpen(false)} | isNotificationDrawerOpen / activeChannelId / !activeChannelId === 'friends' |
| ELEMENT-006 | COMP-001 | 001 | ../client/src/App.jsx:127 | button | "Toggle navigation menu" | onClick={() =&gt; setIsSidebarOpen(!isSidebarOpen)} | !activeChannelId / !activeChannelId === 'friends' |
| ELEMENT-007 | COMP-001 | 001 | ../client/src/App.jsx:146 | ProfileModal | ProfileModal | onClose={() =&gt; setIsProfileModalOpen(false)} | isProfileModalOpen |
| ELEMENT-008 | COMP-001 | 001 | ../client/src/App.jsx:151 | AppSettingsModal | AppSettingsModal | onToggleTheme={toggleTheme} onOpenProfile={() =&gt; { setIsSettingsModalOpen(false); setIsProfileModalOpen(true); }} onClose={() =&gt; setIsSettingsModalOpen(false)} | isSettingsModalOpen |
| ELEMENT-009 | COMP-001 | 001 | ../client/src/App.jsx:166 | SearchModal | SearchModal | onClose={() =&gt; setIsSearchModalOpen(false)} | isSearchModalOpen |
| ELEMENT-429 | COMP-075 | 001 | src/components/MobileClient.jsx:71 | WebView | WebView | onMessage={receive} onOpenWindow={handleNewWindow} | No explicit local guard identified |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/App.jsx:31 | [isMemberDrawerOpen, setIsMemberDrawerOpen] | React.useState(false) |
| ../client/src/App.jsx:32 | [isProfileModalOpen, setIsProfileModalOpen] | React.useState(false) |
| ../client/src/App.jsx:33 | [isSearchModalOpen, setIsSearchModalOpen] | React.useState(false) |
| ../client/src/App.jsx:34 | [isSettingsModalOpen, setIsSettingsModalOpen] | React.useState(false) |
| ../client/src/App.jsx:35 | [isSidebarOpen, setIsSidebarOpen] | React.useState(false) |
| ../client/src/App.jsx:36 | [isNotificationDrawerOpen, setIsNotificationDrawerOpen] | React.useState(false) |
| ../client/src/App.jsx:37 | [theme, setTheme] | React.useState(() =&gt; typeof window !== 'undefined' && localStorage.getItem('chat_theme') === 'light' ? 'light' : 'dark' ) |
| ../client/src/context/AuthContext.jsx:7 | [user, setUser] | useState(null) |
| ../client/src/context/AuthContext.jsx:8 | [token, setToken] | useState(() =&gt; { if (typeof window !== 'undefined') { return localStorage.getItem('chat_token') &#124;&#124; null; } return null; }) |
| ../client/src/context/AuthContext.jsx:14 | [loading, setLoading] | useState(true) |
| src/components/MobileClient.jsx:23 | origins | ['*'] |
| src/components/MobileClient.jsx:35 | [light, setLight] | useState(false) |
| src/components/MobileClient.jsx:36 | [generation, setGeneration] | useState(0) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| src/components/MobileClient.jsx:14 | if (/^https:\/\//i.test(url) && !url.startsWith(baseUrl)) { |
| src/components/MobileClient.jsx:15 | Linking.openURL(url).catch(() =&gt; Alert.alert('Unable to open link')); |
| src/components/MobileClient.jsx:47 | if (url !== baseUrl && url !== baseUrl.slice(0, -1) && url !== 'about:blank') return; |
| src/components/MobileClient.jsx:52 | pending.current.then(() =&gt; SecureStore.getItemAsync(key)).catch(() =&gt; null).then(token =&gt; { |
| src/components/MobileClient.jsx:58 | .catch(() =&gt; Alert.alert('Could not update saved login')); |
| ../client/src/context/AuthContext.jsx:30 | } catch (err) { |
| ../client/src/context/AuthContext.jsx:35 | setLoading(false); |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/App.jsx:38 | localStorage.getItem('chat_theme') |
| ../client/src/App.jsx:54 | localStorage.setItem('chat_theme', theme) |
| ../client/src/context/AuthContext.jsx:10 | localStorage.getItem('chat_token') |
| ../client/src/context/AuthContext.jsx:20 | localStorage.removeItem('chat_token') |
| ../client/src/context/AuthContext.jsx:28 | api.getMe(token) |
| ../client/src/context/AuthContext.jsx:41 | api.loginUser(username, password) |
| ../client/src/context/AuthContext.jsx:45 | localStorage.setItem('chat_token', data.token) |
| ../client/src/context/AuthContext.jsx:50 | api.registerUser(userData) |
| ../client/src/context/AuthContext.jsx:54 | localStorage.setItem('chat_token', data.token) |
| ../client/src/context/AuthContext.jsx:59 | api.updateProfile(token, profileData) |
| mobile-web/entry.jsx:18 | post('session', value) |
| mobile-web/entry.jsx:25 | post('theme', document.documentElement.dataset.theme) |
| mobile-web/entry.jsx:29 | post('ready') |
| mobile-web/entry.jsx:30 | post('ready') |
| src/components/MobileClient.jsx:52 | SecureStore.getItemAsync(key) |
| src/components/MobileClient.jsx:57 | SecureStore.setItemAsync(key, value) |
| src/components/MobileClient.jsx:57 | SecureStore.deleteItemAsync(key) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
