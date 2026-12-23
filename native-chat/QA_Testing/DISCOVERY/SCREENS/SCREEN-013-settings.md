# SCREEN-013 · Settings

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Settings

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Three dots on Chat or Messages on empty home → identity, Nex ID and five categories. Avatar opens profile. Close or Android back returns to workspace.

**Evidence** mobile-web/Settings.jsx:1–93, mobile-web/Dock.jsx:19–27. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-013, FLOW-076, FLOW-081, FLOW-083 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-044 Avatar, COMP-054 Settings, COMP-084 Generated controls and options

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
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
| ELEMENT-458 | COMP-084 | 013 | mobile-web/Settings.jsx:10 | option | Appearance | select → category body | Shared template expansion |
| ELEMENT-459 | COMP-084 | 013 | mobile-web/Settings.jsx:10 | option | Chat & Messaging | select → category body | Shared template expansion |
| ELEMENT-460 | COMP-084 | 013 | mobile-web/Settings.jsx:10 | option | Notifications & Sound | select → category body | Shared template expansion |
| ELEMENT-461 | COMP-084 | 013 | mobile-web/Settings.jsx:10 | option | Privacy & Security | select → category body | Shared template expansion |
| ELEMENT-462 | COMP-084 | 013 | mobile-web/Settings.jsx:10 | option | Account & System | select → category body | Shared template expansion |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| mobile-web/Settings.jsx:23 | [handle,setHandle] | useState(user.handle) |
| mobile-web/Settings.jsx:24 | [menu,setMenu] | useState(false) |
| mobile-web/Settings.jsx:25 | [dialog,setDialog] | useState(null) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| mobile-web/Dock.jsx:22 | {person.avatar ? &lt;img src={person.avatar} alt=""/&gt; : Array.from(nameOf(person))[0]?.toUpperCase()} |
| mobile-web/Settings.jsx:30 | social(token,'?q=').then(data=&gt;{if(live)setHandle(data.me?.handle);}).catch(()=&gt;{}); |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| mobile-web/Settings.jsx:30 | social(token,'?q=') |
| mobile-web/Settings.jsx:64 | openSocial('My ID') |
| mobile-web/Settings.jsx:84 | openSocial('Privacy') |
| mobile-web/Settings.jsx:86 | openSocial('My ID') |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-030, API-031, API-032, API-033, API-034, API-035, API-036, API-037, API-038, API-039

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
