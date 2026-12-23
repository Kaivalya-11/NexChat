# SCREEN-017 · Notifications & Sound

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Notifications & Sound

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Settings → sound, notification and voice/video preferences. Test sound and permission handling require device approval. Browser notifications do not establish native push.

**Evidence** mobile-web/Settings.jsx:1–93, ../client/src/components/UI/AppSettingsModal.jsx:25–175, ../client/src/components/UI/AppSettingsModal.jsx:466–600. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-017, FLOW-083 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-027 AppSettingsModal, COMP-054 Settings

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-250 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:468 | ToggleOption | "Message Alert Chimes" | onChange={handleToggleSound} | activeTab === 'notifications' |
| ELEMENT-251 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:493 | button | Play Chime | onClick={handleTestSound} | activeTab === 'notifications' |
| ELEMENT-252 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:518 | ToggleOption | "Direct Message Sound Alerts" | onChange={(val) =&gt; updateSetting('nexchat_dm_alerts', val, setDmAlerts)} | activeTab === 'notifications' |
| ELEMENT-253 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:525 | ToggleOption | "Mention Alerts (@all / @username)" | onChange={(val) =&gt; updateSetting('nexchat_mention_alerts', val, setMentionAlerts)} | activeTab === 'notifications' |
| ELEMENT-254 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:553 | button | Enable | onClick={handleRequestNotifPermission} | browserNotifStatus !== 'granted' / activeTab === 'notifications' |
| ELEMENT-255 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:577 | ToggleOption | "Incoming Call Ringtone" | onChange={(val) =&gt; updateSetting('nexchat_call_chime', val, setCallChime)} | activeTab === 'calls' |
| ELEMENT-256 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:584 | ToggleOption | "Join Calls With Microphone Muted" | onChange={(val) =&gt; updateSetting('nexchat_auto_mute_mic', val, setAutoMuteMic)} | activeTab === 'calls' |
| ELEMENT-257 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:591 | ToggleOption | "Join Video Calls With Camera Off" | onChange={(val) =&gt; updateSetting('nexchat_auto_cam_off', val, setAutoCamOff)} | activeTab === 'calls' |
| ELEMENT-339 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:54 | button | "Back to settings" | onClick={()=&gt;select('')} | current |
| ELEMENT-340 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:55 | button | "Conversation menu" | onClick={()=&gt;setMenu(!menu)} | !current / aria-expanded={menu} |
| ELEMENT-341 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:57 | button | "Back from settings" | onClick={close} | No explicit local guard identified |
| ELEMENT-342 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:60 | button | "Edit my profile" | onClick={profile} | !current |
| ELEMENT-343 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:64 | button | {handle &#124;&#124; 'My Nex ID'} | onClick={()=&gt;openSocial('My ID')} | !current |
| ELEMENT-344 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:67 | button | {label} | onClick={()=&gt;select(id)} | each tabs.filter(tab=&gt;descriptions[tab.id]).map / !current |
| ELEMENT-345 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:71 | div | div | onClick={e=&gt;{if(e.target===e.currentTarget)setMenu(false);}} | menu / !current |
| ELEMENT-346 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:73 | button | Start direct message | onClick={()=&gt;setDialog('dm')} | menu / !current |
| ELEMENT-347 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:74 | button | Create channel | onClick={()=&gt;setDialog('create')} | menu / !current |
| ELEMENT-348 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:75 | button | Search all messages | onClick={()=&gt;{close();search();}} | menu / !current |
| ELEMENT-349 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:76 | button | Manage {c.name} | onClick={()=&gt;setDialog(c)} | each channels.filter(c=&gt;c.isGroup).map / menu / !current |
| ELEMENT-350 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:79 | CreateChannelModal | CreateChannelModal | onClose={dismiss} onSelectChannel={close} | dialog==='create' / !current |
| ELEMENT-351 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:80 | StartDMModal | StartDMModal | onClose={dismiss} onSelectChannel={close} | dialog==='dm' / !current |
| ELEMENT-352 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:81 | ChannelSettingsModal | ChannelSettingsModal | onClose={dismiss} | dialog?.id / !current |
| ELEMENT-353 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:83 | button | Switch to {nextTheme} Mode | onClick={toggleTheme} | activeTab==='appearance' / !!current |
| ELEMENT-354 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:84 | button | Privacy | onClick={()=&gt;openSocial('Privacy')} | activeTab==='privacy' / !!current |
| ELEMENT-355 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:86 | button | My ID | onClick={()=&gt;openSocial('My ID')} | activeTab==='account' / !!current |
| ELEMENT-356 | COMP-054 | 013, 014, 015, 016, 017, 018, 019 | mobile-web/Settings.jsx:87 | button | Logout | onClick={()=&gt;{close();logout();}} | activeTab==='account' / !!current |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-057 | ELEMENT-250 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:468 | "Message Alert Chimes" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={handleToggleSound} | activeTab === 'notifications' | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-058 | ELEMENT-252 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:518 | "Direct Message Sound Alerts" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_dm_alerts', val, setDmAlerts)} | activeTab === 'notifications' | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-059 | ELEMENT-253 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:525 | "Mention Alerts (@all / @username)" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_mention_alerts', val, setMentionAlerts)} | activeTab === 'notifications' | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-060 | ELEMENT-255 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:577 | "Incoming Call Ringtone" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_call_chime', val, setCallChime)} | activeTab === 'calls' | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-061 | ELEMENT-256 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:584 | "Join Calls With Microphone Muted" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_auto_mute_mic', val, setAutoMuteMic)} | activeTab === 'calls' | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-062 | ELEMENT-257 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:591 | "Join Video Calls With Camera Off" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_auto_cam_off', val, setAutoCamOff)} | activeTab === 'calls' | Settings switch → local update callback. Verify persistence and downstream effect separately. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/UI/AppSettingsModal.jsx:26 | [activeTab, setActiveTab] | useState('appearance') |
| ../client/src/components/UI/AppSettingsModal.jsx:29 | [compactMode, setCompactMode] | useState(false) |
| ../client/src/components/UI/AppSettingsModal.jsx:30 | [fontSize, setFontSize] | useState('standard') |
| ../client/src/components/UI/AppSettingsModal.jsx:31 | [clockFormat, setClockFormat] | useState('12h') |
| ../client/src/components/UI/AppSettingsModal.jsx:34 | [enterToSend, setEnterToSend] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:35 | [autoScroll, setAutoScroll] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:36 | [autoPreview, setAutoPreview] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:37 | [showTyping, setShowTyping] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:38 | [markdownEnabled, setMarkdownEnabled] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:39 | [sendSound, setSendSound] | useState(false) |
| ../client/src/components/UI/AppSettingsModal.jsx:42 | [soundEnabled, setSoundEnabled] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:43 | [dmAlerts, setDmAlerts] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:44 | [mentionAlerts, setMentionAlerts] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:45 | [browserNotifStatus, setBrowserNotifStatus] | useState('default') |
| ../client/src/components/UI/AppSettingsModal.jsx:48 | [callChime, setCallChime] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:49 | [autoMuteMic, setAutoMuteMic] | useState(false) |
| ../client/src/components/UI/AppSettingsModal.jsx:50 | [autoCamOff, setAutoCamOff] | useState(false) |
| ../client/src/components/UI/AppSettingsModal.jsx:53 | [showOnlineStatus, setShowOnlineStatus] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:54 | [sendReadReceipts, setSendReadReceipts] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:55 | [allowDms, setAllowDms] | useState(true) |
| ../client/src/components/UI/AppSettingsModal.jsx:58 | [cacheCleared, setCacheCleared] | useState(false) |
| ../client/src/components/UI/AppSettingsModal.jsx:158 | keysToClear | ['nexchat_compact_mode', 'channel_drafts', 'nexchat_recent_reactions'] |
| ../client/src/components/UI/AppSettingsModal.jsx:167 | tabs | [ { id: 'appearance', label: 'Appearance', icon: &lt;RiPaletteLine size={16} /&gt; }, { id: 'messaging', label: 'Chat & Messaging', icon: &lt;RiSendPlane2Fill size={16} /&gt; }, { id: 'notifications', label: 'Notifications & Sound', icon: &lt;RiNotification3Line size={16} /&gt; }, { id: 'calls', label: 'Voice & Calls', icon: &lt;RiVidiconLine size={16} /&gt; }, { id: 'privacy', label: 'Privacy & Security', icon: &lt;RiShieldKeyholeLine size={16} /&gt; }, { id: 'account', label: 'Account & System', icon: &lt;RiUser3Line size={16} /&gt; } ] |
| mobile-web/Settings.jsx:23 | [handle,setHandle] | useState(user.handle) |
| mobile-web/Settings.jsx:24 | [menu,setMenu] | useState(false) |
| mobile-web/Settings.jsx:25 | [dialog,setDialog] | useState(null) |

## Loading, errors, validation and duplicate protection

Inspect preference storage and document settings events. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| mobile-web/Settings.jsx:30 | social(token,'?q=').then(data=&gt;{if(live)setHandle(data.me?.handle);}).catch(()=&gt;{}); |
| ../client/src/components/UI/AppSettingsModal.jsx:145 | } catch (err) { |
| ../client/src/components/UI/AppSettingsModal.jsx:162 | } catch (e) { |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/UI/AppSettingsModal.jsx:65 | localStorage.getItem('nexchat_compact_mode') |
| ../client/src/components/UI/AppSettingsModal.jsx:68 | localStorage.getItem('nexchat_font_size') |
| ../client/src/components/UI/AppSettingsModal.jsx:71 | localStorage.getItem('nexchat_clock_format') |
| ../client/src/components/UI/AppSettingsModal.jsx:75 | localStorage.getItem('nexchat_enter_to_send') |
| ../client/src/components/UI/AppSettingsModal.jsx:78 | localStorage.getItem('nexchat_auto_scroll') |
| ../client/src/components/UI/AppSettingsModal.jsx:81 | localStorage.getItem('nexchat_auto_preview') |
| ../client/src/components/UI/AppSettingsModal.jsx:84 | localStorage.getItem('nexchat_show_typing') |
| ../client/src/components/UI/AppSettingsModal.jsx:87 | localStorage.getItem('nexchat_markdown_enabled') |
| ../client/src/components/UI/AppSettingsModal.jsx:90 | localStorage.getItem('nexchat_send_sound') |
| ../client/src/components/UI/AppSettingsModal.jsx:94 | localStorage.getItem('nexchat_sound_enabled') |
| ../client/src/components/UI/AppSettingsModal.jsx:97 | localStorage.getItem('nexchat_dm_alerts') |
| ../client/src/components/UI/AppSettingsModal.jsx:100 | localStorage.getItem('nexchat_mention_alerts') |
| ../client/src/components/UI/AppSettingsModal.jsx:108 | localStorage.getItem('nexchat_call_chime') |
| ../client/src/components/UI/AppSettingsModal.jsx:111 | localStorage.getItem('nexchat_auto_mute_mic') |
| ../client/src/components/UI/AppSettingsModal.jsx:114 | localStorage.getItem('nexchat_auto_cam_off') |
| ../client/src/components/UI/AppSettingsModal.jsx:118 | localStorage.getItem('nexchat_show_status') |
| ../client/src/components/UI/AppSettingsModal.jsx:121 | localStorage.getItem('nexchat_read_receipts') |
| ../client/src/components/UI/AppSettingsModal.jsx:124 | localStorage.getItem('nexchat_allow_dms') |
| ../client/src/components/UI/AppSettingsModal.jsx:143 | Notification.requestPermission() |
| ../client/src/components/UI/AppSettingsModal.jsx:159 | localStorage.removeItem(k) |
| mobile-web/Settings.jsx:30 | social(token,'?q=') |
| mobile-web/Settings.jsx:64 | openSocial('My ID') |
| mobile-web/Settings.jsx:84 | openSocial('Privacy') |
| mobile-web/Settings.jsx:86 | openSocial('My ID') |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. 

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
