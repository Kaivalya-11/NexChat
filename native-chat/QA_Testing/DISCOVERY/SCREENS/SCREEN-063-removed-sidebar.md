# SCREEN-063 · Removed sidebar

Source only, normal entry unverified · Shared source only or alternate · Android target, iOS not exercised.

**Path** Alternate or removed

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Source only. Build removes sidebar and backdrop. No mobile entry, distinct from legacy native list.

**Evidence** ../client/src/components/Sidebar/Sidebar.jsx:1–394, ../client/src/components/Sidebar/UserProfilePanel.jsx:1–316. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-063 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-020 Sidebar, COMP-022 UserProfilePanel

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-164 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:124 | button | Discover | onClick={()=&gt;openSocial()} | No explicit local guard identified |
| ELEMENT-165 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:126 | button | Chat requests | onClick={()=&gt;openSocial('Requests')} | pending&gt;0 |
| ELEMENT-166 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:131 | motion.div | motion.div | onKeyDown={activateRow} onClick={() =&gt; handleSelect('friends')} | aria-pressed={activeChannelId === 'friends'} |
| ELEMENT-167 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:156 | motion.button | "Create channel" | onClick={() =&gt; setShowCreateChannel(true)} | No explicit local guard identified |
| ELEMENT-168 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:172 | button | Create Channel | onClick={() =&gt; setShowCreateChannel(true)} | groupChannels.length === 0 |
| ELEMENT-169 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:185 | motion.div | {hasUnread && ( &lt;motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="unread-badge" style={{ backgroundColor… | onKeyDown={activateRow} onClick={() =&gt; handleSelect(c.id)} | each groupChannels.map / !groupChannels.length === 0 |
| ELEMENT-170 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:228 | button | "Channel Settings" | onClick={(e) =&gt; { e.stopPropagation(); setSelectedChannelForSettings(c); setShowChannelSettings(true); }} | isActive / each groupChannels.map / !groupChannels.length === 0 |
| ELEMENT-171 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:250 | motion.button | "Start direct message" | onClick={() =&gt; setShowStartDM(true)} | No explicit local guard identified |
| ELEMENT-172 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:266 | button | Start a Chat | onClick={() =&gt; setShowStartDM(true)} | dmChannels.length === 0 |
| ELEMENT-173 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:280 | motion.div | {hasUnread && ( &lt;motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="unread-badge" style={{ backgroundColor… | onKeyDown={activateRow} onClick={() =&gt; handleSelect(c.id)} | each dmChannels.map / !dmChannels.length === 0 |
| ELEMENT-174 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:333 | button | "Chat Settings" | onClick={(e) =&gt; { e.stopPropagation(); setSelectedChannelForSettings(c); setShowChannelSettings(true); }} | isActive / each dmChannels.map / !dmChannels.length === 0 |
| ELEMENT-175 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:355 | UserProfilePanel | UserProfilePanel | onOpenProfile={onOpenProfile} onOpenSearch={onOpenSearch} onOpenSettings={onOpenSettings} onToggleTheme={onToggleTheme} | No explicit local guard identified |
| ELEMENT-176 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:368 | CreateChannelModal | CreateChannelModal | onClose={() =&gt; setShowCreateChannel(false)} | showCreateChannel && typeof document !== 'undefined' |
| ELEMENT-177 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:374 | StartDMModal | StartDMModal | onClose={() =&gt; setShowStartDM(false)} | showStartDM && typeof document !== 'undefined' |
| ELEMENT-178 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:380 | ChannelSettingsModal | ChannelSettingsModal | onClose={() =&gt; { setShowChannelSettings(false); setSelectedChannelForSettings(null); }} | showChannelSettings && selectedChannelForSettings && typeof document !== 'u… |
| ELEMENT-183 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:46 | div | {showStatus && ( &lt;div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '14px', height: '14px', borderRadi… | onClick={onOpenProfile} | No explicit local guard identified |
| ELEMENT-184 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:113 | button | button | onClick={onOpenProfile} | No explicit local guard identified |
| ELEMENT-185 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:148 | Link | Link | href="/admin" | user.isAdmin &#124;&#124; user.role === 'admin' |
| ELEMENT-186 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:194 | button | {theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} | onClick={onToggleTheme} | No explicit local guard identified |
| ELEMENT-187 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:231 | button | "Application Settings" | onClick={() =&gt; { if (onOpenSettings) onOpenSettings(); else setShowSettingsModal(true); }} | No explicit local guard identified |
| ELEMENT-188 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:267 | button | "Log out" | onClick={logout} | No explicit local guard identified |
| ELEMENT-189 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:302 | AppSettingsModal | AppSettingsModal | onToggleTheme={onToggleTheme} onOpenProfile={onOpenProfile} onClose={() =&gt; setShowSettingsModal(false)} | showSettingsModal && typeof document !== 'undefined' |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Sidebar/Sidebar.jsx:32 | [pending,setPending] | useState(0) |
| ../client/src/components/Sidebar/Sidebar.jsx:82 | [showCreateChannel, setShowCreateChannel] | useState(false) |
| ../client/src/components/Sidebar/Sidebar.jsx:83 | [showStartDM, setShowStartDM] | useState(false) |
| ../client/src/components/Sidebar/Sidebar.jsx:84 | [showChannelSettings, setShowChannelSettings] | useState(false) |
| ../client/src/components/Sidebar/Sidebar.jsx:85 | [selectedChannelForSettings, setSelectedChannelForSettings] | useState(null) |
| ../client/src/components/Sidebar/UserProfilePanel.jsx:17 | [showSettingsModal, setShowSettingsModal] | useState(false) |
| ../client/src/components/Sidebar/UserProfilePanel.jsx:18 | [showStatus, setShowStatus] | useState(() =&gt; { return typeof window !== 'undefined' ? localStorage.getItem('nexchat_show_status') !== 'false' : true; }) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Sidebar/Sidebar.jsx:35 | const update=()=&gt;social(token,'/pending').then(data=&gt;{if(active)setPending(data.count&#124;&#124;0);}).catch(()=&gt;{}); |
| ../client/src/components/Sidebar/Sidebar.jsx:52 | event.preventDefault(); |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Sidebar/Sidebar.jsx:35 | social(token,'/pending') |
| ../client/src/components/Sidebar/Sidebar.jsx:124 | openSocial() |
| ../client/src/components/Sidebar/Sidebar.jsx:126 | openSocial('Requests') |
| ../client/src/components/Sidebar/UserProfilePanel.jsx:19 | localStorage.getItem('nexchat_show_status') |
| ../client/src/components/Sidebar/UserProfilePanel.jsx:25 | localStorage.getItem('nexchat_show_status') |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006, API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
