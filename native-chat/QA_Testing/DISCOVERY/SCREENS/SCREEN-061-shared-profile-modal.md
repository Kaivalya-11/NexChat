# SCREEN-061 · Shared profile modal

Source only, normal entry unverified · Shared source only or alternate · Android target, iOS not exercised.

**Path** Alternate or removed

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Source only. Mobile open-profile wiring uses workspace instead of desktop modal.

**Evidence** ../client/src/components/Auth/ProfileModal.jsx:1–453. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-061 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-004 ProfileModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-017 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:156 | motion.div | {/* Camera Modal */} {/* Crop Modal */} | onClick={onClose} | No explicit local guard identified |
| ELEMENT-018 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:162 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-019 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:173 | button | "Close edit profile modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-020 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:176 | form | {/* Avatar Section */} {/* Status Text */} {/* Presence */} | onSubmit={handleSave} | No explicit local guard identified |
| ELEMENT-021 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:188 | motion.img | motion.img | onClick={() =&gt; !uploading && setShowSourceMenu(v =&gt; !v)} | No explicit local guard identified |
| ELEMENT-022 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:223 | button | Gallery / Media | onClick={openFileGallery} | showSourceMenu |
| ELEMENT-023 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:238 | button | Camera | onClick={openCamera} | showSourceMenu |
| ELEMENT-024 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:257 | input | input | onChange={onFileChange} | No explicit local guard identified |
| ELEMENT-025 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:267 | input | "What's on your mind?" | onChange={e =&gt; setStatusText(e.target.value)} | No explicit local guard identified |
| ELEMENT-026 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:283 | button | button | onClick={() =&gt; setStatus(p.id)} | each [ { id: 'online', label: 'Online', color: '#6366F1' }, { id: 'away', label: 'Away', color: '#F59E0B' }, { id: 'dnd', label: 'Do Not Dis… |
| ELEMENT-027 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:317 | button | Cancel | onClick={onClose} | No explicit local guard identified |
| ELEMENT-028 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:318 | motion.button | {saving ? 'Saving...' : 'Save Changes'} | type="submit" | disabled={saving} |
| ELEMENT-029 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:330 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | showCamera |
| ELEMENT-030 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:340 | video | "Live camera preview" | implicit or delegated | showCamera |
| ELEMENT-031 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:352 | motion.button | Capture | onClick={capturePhoto} | showCamera |
| ELEMENT-032 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:361 | motion.button | Cancel | onClick={() =&gt; setShowCamera(false)} | showCamera |
| ELEMENT-033 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:378 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | cropSrc |
| ELEMENT-034 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:401 | ReactCrop | ReactCrop | onChange={c =&gt; setCrop(c)} | cropSrc |
| ELEMENT-035 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:424 | button | Cancel | onClick={() =&gt; setCropSrc(null)} | cropSrc |
| ELEMENT-036 | COMP-004 | 061 | ../client/src/components/Auth/ProfileModal.jsx:432 | motion.button | Apply Crop | onClick={handleCropConfirm} | cropSrc |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-004 | ELEMENT-024 | 061 | ../client/src/components/Auth/ProfileModal.jsx:257 | input | type="file" accept="image/*" | onChange={onFileChange} | No explicit local guard identified | Shared profile input. Inspect upstream binding. No verified mobile route. |
| INPUT-005 | ELEMENT-025 | 061 | ../client/src/components/Auth/ProfileModal.jsx:267 | "What's on your mind?" | type="text" placeholder="What's on your mind?" value={statusText} | onChange={e =&gt; setStatusText(e.target.value)} | No explicit local guard identified | statusText → User.statusText on shared profile only. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Auth/ProfileModal.jsx:42 | [status, setStatus] | useState(user.status &#124;&#124; 'online') |
| ../client/src/components/Auth/ProfileModal.jsx:43 | [statusText, setStatusText] | useState(user.statusText &#124;&#124; '') |
| ../client/src/components/Auth/ProfileModal.jsx:44 | [avatar, setAvatar] | useState(user.avatar &#124;&#124; '') |
| ../client/src/components/Auth/ProfileModal.jsx:45 | [saving, setSaving] | useState(false) |
| ../client/src/components/Auth/ProfileModal.jsx:46 | [uploading, setUploading] | useState(false) |
| ../client/src/components/Auth/ProfileModal.jsx:49 | [showSourceMenu, setShowSourceMenu] | useState(false) |
| ../client/src/components/Auth/ProfileModal.jsx:52 | [cropSrc, setCropSrc] | useState(null) |
| ../client/src/components/Auth/ProfileModal.jsx:53 | [crop, setCrop] | useState() |
| ../client/src/components/Auth/ProfileModal.jsx:54 | [completedCrop, setCompletedCrop] | useState() |
| ../client/src/components/Auth/ProfileModal.jsx:55 | [cropFileName, setCropFileName] | useState('avatar.jpg') |
| ../client/src/components/Auth/ProfileModal.jsx:59 | [showCamera, setShowCamera] | useState(false) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Auth/ProfileModal.jsx:72 | .catch(() =&gt; { |
| ../client/src/components/Auth/ProfileModal.jsx:134 | } catch (err) { |
| ../client/src/components/Auth/ProfileModal.jsx:142 | e.preventDefault(); |
| ../client/src/components/Auth/ProfileModal.jsx:189 | whileHover={{ scale: uploading ? 1 : 1.06 }} |
| ../client/src/components/Auth/ProfileModal.jsx:190 | whileTap={{ scale: uploading ? 1 : 0.95 }} |
| ../client/src/components/Auth/ProfileModal.jsx:198 | border: uploading ? '3px solid #6366F1' : '3px solid var(--accent-primary)', |
| ../client/src/components/Auth/ProfileModal.jsx:199 | cursor: uploading ? 'wait' : 'pointer', |
| ../client/src/components/Auth/ProfileModal.jsx:200 | boxShadow: uploading ? '0 0 16px rgba(99,102,241,0.5)' : '0 4px 14px rgba(0,0,0,0.3)', |
| ../client/src/components/Auth/ProfileModal.jsx:201 | opacity: uploading ? 0.75 : 1, transition: 'all 0.3s ease' |
| ../client/src/components/Auth/ProfileModal.jsx:259 | &lt;div style={{ fontSize: '0.8rem', color: uploading ? '#6366F1' : 'var(--text-muted)', marginTop: '8px', transition: 'color 0.3s ease' }}&gt; |
| ../client/src/components/Auth/ProfileModal.jsx:260 | {uploading ? 'Uploading...' : 'Click image to change photo'} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Auth/ProfileModal.jsx:67 | navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } }) |
| ../client/src/components/Auth/ProfileModal.jsx:132 | api.uploadFile(token, file) |
| ../client/src/components/Auth/ProfileModal.jsx:146 | socket.emit('update-status', { status, statusText }) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
