# SCREEN-008 · Your Profile

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Your Profile

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Header avatar or Settings identity → edit name, status and photo → submit or return home. Check busy state and failed update retention.

**Evidence** mobile-web/Dock.jsx:321–362. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-008 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-051 Profile

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-321 | COMP-051 | 008 | mobile-web/Dock.jsx:332 | form | {error && &lt;p role="alert"&gt;{error}&lt;/p&gt;} | onSubmit={e=&gt;{ e.preventDefault(); if(!busy) run(async()=&gt;{ await updateProfile({...draft,displayName:draft.displayName.trim()}); socket?.emit('update-status',{status:draft.status,statusText:draft.statusText}); done(); }); }} | No explicit local guard identified |
| ELEMENT-322 | COMP-051 | 008 | mobile-web/Dock.jsx:343 | input | "Upload profile photo" | onChange={e=&gt;{ const file=e.target.files?.[0]; if(file) run(async()=&gt;{ const {url}=await api.uploadFile(token,file); setDraft(old=&gt;({...old,avatar:url})); }); }} | disabled={busy} |
| ELEMENT-323 | COMP-051 | 008 | mobile-web/Dock.jsx:351 | input | input | implicit or delegated | required=true |
| ELEMENT-324 | COMP-051 | 008 | mobile-web/Dock.jsx:352 | input | input | implicit or delegated | No explicit local guard identified |
| ELEMENT-325 | COMP-051 | 008 | mobile-web/Dock.jsx:353 | select | select | implicit or delegated | No explicit local guard identified |
| ELEMENT-326 | COMP-051 | 008 | mobile-web/Dock.jsx:359 | button | {busy?'Saving…':'Continue'} | implicit or delegated | disabled={busy&#124;&#124;!draft.displayName.trim()} |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-039 | ELEMENT-322 | 008 | mobile-web/Dock.jsx:343 | "Upload profile photo" | type="file" accept="image/*" | onChange={e=&gt;{ const file=e.target.files?.[0]; if(file) run(async()=&gt;{ const {url}=await api.uploadFile(token,file); setDraft(old=&gt;({...old,avatar:url})); }); }} | disabled={busy} | Image → upload URL → draft.avatar → User.avatar on save. |
| INPUT-040 | ELEMENT-323 | 008 | mobile-web/Dock.jsx:351 | input | required=true maxLength={60} | implicit or delegated | required=true | Name → displayName. Required trimmed nonempty up to 60. User.displayName. |
| INPUT-041 | ELEMENT-324 | 008 | mobile-web/Dock.jsx:352 | input | maxLength={160} | implicit or delegated | No explicit local guard identified | Optional Status Text → User.statusText. Mobile max 160. |
| INPUT-042 | ELEMENT-325 | 008 | mobile-web/Dock.jsx:353 | select | implicit | implicit or delegated | No explicit local guard identified | Presence → User.status. online, away, dnd, offline. Also emits update-status. |

| Source | State | Default or options |
| --- | --- | --- |
| mobile-web/Dock.jsx:324 | [draft,setDraft] | useState({displayName:nameOf(user),statusText:user.statusText&#124;&#124;'',status:user.status&#124;&#124;'online',avatar:user.avatar&#124;&#124;''}) |
| mobile-web/Dock.jsx:325 | [busy,setBusy] | useState(false) |
| mobile-web/Dock.jsx:326 | [error,setError] | useState('') |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| mobile-web/Dock.jsx:329 | setBusy(true); setError(''); |
| mobile-web/Dock.jsx:330 | try {await action();} catch(e){setError(e.message);} finally {setBusy(false);} |
| mobile-web/Dock.jsx:333 | e.preventDefault(); |
| mobile-web/Dock.jsx:334 | if(!busy) run(async()=&gt;{ |
| mobile-web/Dock.jsx:335 | await updateProfile({...draft,displayName:draft.displayName.trim()}); |
| mobile-web/Dock.jsx:358 | {error && &lt;p role="alert"&gt;{error}&lt;/p&gt;} |
| mobile-web/Dock.jsx:359 | &lt;button className="nc-primary" disabled={busy&#124;&#124;!draft.displayName.trim()}&gt;{busy?'Saving…':'Continue'}&lt;/button&gt; |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| mobile-web/Dock.jsx:346 | api.uploadFile(token,file) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006, API-040

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
