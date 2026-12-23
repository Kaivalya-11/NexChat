# Workflows

Source-derived paths, not executed acceptance tests. First entries cover individual screen transitions. Multi-screen journeys follow. No separate product specification supplied. Check negative paths in the linked screen records and the validation register in 03.

| Workflow | Screen IDs | Entry, action, result and alternatives |
| --- | --- | --- |
| FLOW-001 | SCREEN-001 | Startup → native module gate → cached session or authentication. Back exits at root. Renderer loss remounts the WebView. Saved login errors use a native alert. |
| FLOW-002 | SCREEN-002 | Signed out → enter username and password → submit → home or inline error. Toggle to registration. Remember username does not store the password in the mobile transform. |
| FLOW-003 | SCREEN-003 | Signed out → Sign up → complete account fields → register or correct validation. Toggle back to sign in. |
| FLOW-004 | SCREEN-004 | Signed in with no active inbox content → Discover, profile or floating navigation. Loading precedes resolution. First pending introduction changes the home branch. |
| FLOW-005 | SCREEN-005 | Home with channels, requests or circle data → search, story shortcuts, filter row or settings. Select a row to enter chat or social panel. Your story is a placeholder. Search and filters are local. |
| FLOW-006 | SCREEN-006 | Messages → chevron → Communities, Circles or Requests. Select, tap outside, Escape or back to dismiss. All, Direct Messages and Channels stay visible. |
| FLOW-007 | SCREEN-007 | Header menu on non-inbox pages opens draggable vertical navigation. Drag snaps to edge for this JS session. Bottom navigation in inbox and social panels is fixed. Select destination or dismiss. |
| FLOW-008 | SCREEN-008 | Header avatar or Settings identity → edit name, status and photo → submit or return home. Check busy state and failed update retention. |
| FLOW-009 | SCREEN-009 | Discover shortcut → view cards, swipe or skip, add friend or request chat. Safety options expose block/report. Exhaustion and retry depend on social response. |
| FLOW-010 | SCREEN-010 | Friends destination → list → Chat opens eligible DM, restricted rows show unavailable. Remove requires confirmation. Discover leaves this page. |
| FLOW-011 | SCREEN-011 | Friends → Requests → accept or decline incoming or inspect sent. These are separate from introductions. Switch tabs to leave. |
| FLOW-012 | SCREEN-012 | Friends → Add Friends → search by username → add result or revise empty query. Switch tabs to leave. |
| FLOW-013 | SCREEN-013 | Three dots on Chat or Messages on empty home → identity, Nex ID and five categories. Avatar opens profile. Close or Android back returns to workspace. |
| FLOW-014 | SCREEN-014 | Settings → menu → start DM, create or manage a group, search messages. Outside tap or back dismisses. |
| FLOW-015 | SCREEN-015 | Settings → Appearance → switch theme, sizing, time and display options. Preferences update locally. Back to settings or close. |
| FLOW-016 | SCREEN-016 | Settings → chat preferences → change switches. Return to settings and reopen to verify local persistence. |
| FLOW-017 | SCREEN-017 | Settings → sound, notification and voice/video preferences. Test sound and permission handling require device approval. Browser notifications do not establish native push. |
| FLOW-018 | SCREEN-018 | Settings → privacy controls or Privacy link for social preferences. Close social dialog before leaving settings. |
| FLOW-019 | SCREEN-019 | Settings → profile, ID or logout. Logout clears auth via session bridge. Account actions require synthetic identity. |
| FLOW-020 | SCREEN-020 | Conversation menu → choose eligible person → DM opens or error. Cancel returns to menu. |
| FLOW-021 | SCREEN-021 | Conversation menu → channel form → submit → selected channel. Cancel closes without saving. |
| FLOW-022 | SCREEN-022 | Conversation menu → Manage group → load details. Owner/admin/member capabilities differ. Save, manage members or confirm restricted operations. Close to leave. |
| FLOW-023 | SCREEN-023 | Select channel ID → join, read history, compose, reply or inspect attachments. Header back returns home. Restricted or removed messages and empty history are separate states. |
| FLOW-024 | SCREEN-024 | Conversation → header actions → members, notifications or search when eligible. Outside or back closes. |
| FLOW-025 | SCREEN-025 | Composer plus → document, photos/videos, camera, audio, contact, poll, sticker, emoji or voice. File picker cancel and upload errors return to composer. |
| FLOW-026 | SCREEN-026 | Attachment menu → emoji inserts into draft or sticker action sends. Dismiss picker to resume. Standalone emoji button hidden by mobile CSS. |
| FLOW-027 | SCREEN-027 | Attachment menu → voice → microphone permission → record and stop. Verify permission denial and interrupted upload on device. |
| FLOW-028 | SCREEN-028 | Attachment menu → Camera → allow capture, capture or dismiss. Test missing media devices and denial. |
| FLOW-029 | SCREEN-029 | Attachment menu → Contact → select contact or close. Verify eligible users before sharing. |
| FLOW-030 | SCREEN-030 | Attachment menu → Poll → question and options → submit or close. Observe validation before attempting a synthetic send. |
| FLOW-031 | SCREEN-031 | Poll message → option → updated votes via realtime. Eligibility and result presentation depend on poll state. |
| FLOW-032 | SCREEN-032 | Long press message → quick reactions or available actions. Ownership and permissions gate actions. Dismiss or choose action. Verify restricted messages separately. |
| FLOW-033 | SCREEN-033 | Forward action → select destination → forward or cancel. Requires explicit synthetic write scope. |
| FLOW-034 | SCREEN-034 | Thread action → parent and replies → reply or close. Parent ID scopes history. Back dismisses thread. |
| FLOW-035 | SCREEN-035 | Open supported attachment → preview or download → close. External HTTPS handling is delegated to host. |
| FLOW-036 | SCREEN-036 | Group header → members → inspect eligible actions or close. Channel membership determines visibility. |
| FLOW-037 | SCREEN-037 | Header options → Notifications → inspect items and dismiss. No assumption of OS notification delivery. |
| FLOW-038 | SCREEN-038 | Conversation header or settings menu → query → select result or close. Verify empty and unavailable results. |
| FLOW-039 | SCREEN-039 | Eligible chat action or incoming signaling → ringing → accept or reject → in-call media controls → end. Requires two permitted accounts and media access. |
| FLOW-040 | SCREEN-040 | Conditional destructive confirmation → dismiss or confirm. Do not exercise destructive actions during discovery. |
| FLOW-041 | SCREEN-041 | Global overlays → connection changes or eligible announcement → dismiss or recover. Check reconnect without assuming offline queueing. |
| FLOW-042 | SCREEN-042 | Dock → joined and public rooms → open, join, leave if non-owner, report or create. QR link opens identity panel. |
| FLOW-043 | SCREEN-043 | Communities create or circle Start group chat → name, visibility and people → submit or cancel. Successful entry selects channel. |
| FLOW-044 | SCREEN-044 | Dock → personal circles and shared updates → edit, delete or start group chat. Empty updates state is distinct. |
| FLOW-045 | SCREEN-045 | Create or edit → choose friends, status and duration → save or cancel. Shared status visibility depends on membership and expiry. |
| FLOW-046 | SCREEN-046 | Circle delete → confirm or dismiss. Destructive, defer to approved fixtures. |
| FLOW-047 | SCREEN-047 | Dock or introduction row → accept, decline or cancel according to direction. Incoming can be blocked or reported. Accepted request may enter DM. |
| FLOW-048 | SCREEN-048 | Settings or QR shortcut → QR, username and handle → copy or manual selection on clipboard error. Close returns to origin. |
| FLOW-049 | SCREEN-049 | My ID → camera or image file → decode and find identity. Invalid code or denied camera shows feedback. No automatic friendship. |
| FLOW-050 | SCREEN-050 | Settings privacy link → update discovery preferences or unblock. Check save errors, reload and blocked list. |
| FLOW-051 | SCREEN-051 | Safety or request → review blocking implications → confirm or cancel. Verify relationship refresh only with test data. |
| FLOW-052 | SCREEN-052 | Safety or report action with target → category and description → submit or cancel. Never send a live moderation report in discovery. |
| FLOW-053 | SCREEN-053 | Conditional shared SocialHub view, distinct from mobile swipe Discover. Check QR result entry and missing normal tab navigation. |
| FLOW-054 | SCREEN-054 | Shared social message choice → introduction → submit or dismiss. Mobile swipe page has its own composer. |
| FLOW-055 | SCREEN-055 | Fallback only. Loading → replace /chat or /login based on stored token. |
| FLOW-056 | SCREEN-056 | Fallback /login → sign in or sign up. Missing details or email alert → correct or retry. |
| FLOW-057 | SCREEN-057 | Fallback /chat → redirect without token, loading without user, otherwise sidebar when no channel selected. |
| FLOW-058 | SCREEN-058 | Fallback status, channel creation or loaded-message search → Save or Close. Account and member details use native alerts. |
| FLOW-059 | SCREEN-059 | Fallback channel ID → history and composer → back. Unknown channel can return to list. |
| FLOW-060 | SCREEN-060 | Fallback friends sentinel → choose friend to enter DM or return to list. |
| FLOW-061 | SCREEN-061 | Source only. Mobile open-profile wiring uses workspace instead of desktop modal. |
| FLOW-062 | SCREEN-062 | Shared channel sentinel friends. Normal mobile navigation uses the separate workspace Friends implementation. |
| FLOW-063 | SCREEN-063 | Source only. Build removes sidebar and backdrop. No mobile entry, distinct from legacy native list. |
| FLOW-064 | SCREEN-064 | Incoming call signal → accept or decline. Media denial and peer departure require two clients. |
| FLOW-065 | SCREEN-065 | Outgoing or accepted call → local/remote streams, audio/video controls, end and cleanup. Device-dependent. |
| FLOW-066 | SCREEN-066 | Opening panel → pending data, notice and retry or content. Back closes editor before panel. |
| FLOW-067 | SCREEN-067 | Management member list → invite, remove, grant or revoke when permitted. Verify server rejection after role changes. |
| FLOW-068 | SCREEN-068 | Pending attachment chips or reply banner → remove or cancel or send. Return to composer on cancellation. |
| FLOW-069 | SCREEN-069 | Results state of search overlay, query dependent. Select result or dismiss. Empty or failed queries may be retried. |
| FLOW-070 | SCREEN-070 | Authentication rejection → visible error or retained form. Check account restrictions on synthetic accounts only. |
| FLOW-071 | SCREEN-001 → SCREEN-002 → SCREEN-003 → SCREEN-004 → SCREEN-005 → SCREEN-019 | Cold launch → sign in or register → initial workspace → relaunch with saved session → logout. Retry invalid credentials without assuming session restoration. |
| FLOW-072 | SCREEN-004 → SCREEN-009 → SCREEN-047 → SCREEN-023 → SCREEN-005 | Discover → request → outgoing introduction → second account accepts → DM. Cancellation, rejection or blocking must not be treated as acceptance. |
| FLOW-073 | SCREEN-012 → SCREEN-011 → SCREEN-010 → SCREEN-023 | Find user → send friend request → accept from peer → open DM or see unavailable. Friendship and introduction flows are independent. |
| FLOW-074 | SCREEN-005 → SCREEN-006 → SCREEN-042 → SCREEN-043 → SCREEN-023 → SCREEN-022 → SCREEN-067 | Filter → community → create or join → open group → inspect membership roles. Compare owner, admin, member and nonmember with test fixtures. |
| FLOW-075 | SCREEN-044 → SCREEN-045 → SCREEN-005 → SCREEN-046 | Create circle → select friends and status → inspect shared updates and expiry. Delete only after separate approval. |
| FLOW-076 | SCREEN-013 → SCREEN-048 → SCREEN-049 → SCREEN-053 | Open ID → scan permitted synthetic QR → inspect result. Handle camera refusal, invalid input and clipboard failure. |
| FLOW-077 | SCREEN-023 → SCREEN-025 → SCREEN-028 → SCREEN-068 → SCREEN-035 | Composer → capture or pick → upload → preview → send only when allowed → open media. Test cancellation and rejected file limits. |
| FLOW-078 | SCREEN-023 → SCREEN-025 → SCREEN-030 → SCREEN-031 | Compose poll with trimmed question and at least two nonblank options, UI caps options at ten → send → peer votes → observe update. |
| FLOW-079 | SCREEN-023 → SCREEN-032 → SCREEN-034 → SCREEN-033 | Message action → reply or thread → forward to permitted destination. Compare self, peer and restricted messages. |
| FLOW-080 | SCREEN-023 → SCREEN-024 → SCREEN-039 → SCREEN-064 → SCREEN-065 | DM call → second device accepts or declines → toggle media → end. Check interruption and refusal. |
| FLOW-081 | SCREEN-013 → SCREEN-014 → SCREEN-020 → SCREEN-021 → SCREEN-023 | Settings menu → start DM or create group → close settings and select conversation. Cancel leaves menu available. |
| FLOW-082 | SCREEN-042 → SCREEN-052 → SCREEN-051 → SCREEN-050 | Report or block eligible target → verify privacy list → unblock. Do not write to real services. |
| FLOW-083 | SCREEN-013 → SCREEN-015 → SCREEN-016 → SCREEN-017 → SCREEN-018 → SCREEN-019 | Edit each settings group → return → reopen → verify persisted controls separately from server preferences. |
| FLOW-084 | SCREEN-023 → SCREEN-041 → SCREEN-005 | Network interruption → watch connection indicator → reconnect and refresh inbox. No guarantee of queued delivery. |
