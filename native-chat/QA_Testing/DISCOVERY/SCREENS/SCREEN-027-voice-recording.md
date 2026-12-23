# SCREEN-027 · Voice recording

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Voice recording

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Attachment menu → voice → microphone permission → record and stop. Verify permission denial and interrupted upload on device.

**Evidence** ../client/src/components/Chat/MessageInput.jsx:41–231, ../client/src/components/Chat/MessageInput.jsx:550–600. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-027 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-009 MessageInput

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-071 | COMP-009 | 023, 027, 034 | ../client/src/components/Chat/MessageInput.jsx:556 | button | "Stop recording voice message" | onClick={stopRecording} | isRecording |
| ELEMENT-072 | COMP-009 | 023, 027, 034 | ../client/src/components/Chat/MessageInput.jsx:567 | button | "Record voice message" | onClick={startRecording} | !isRecording / disabled={isUploading} |
| ELEMENT-073 | COMP-009 | 023, 027, 034 | ../client/src/components/Chat/MessageInput.jsx:579 | button | "Send message" | type="submit" | disabled={(!content.trim() && media.length === 0) &#124;&#124; isUploading} |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Chat/MessageInput.jsx:46 | [content, setContent] | useState('') |
| ../client/src/components/Chat/MessageInput.jsx:47 | [media, setMedia] | useState([]) |
| ../client/src/components/Chat/MessageInput.jsx:48 | [isUploading, setIsUploading] | useState(false) |
| ../client/src/components/Chat/MessageInput.jsx:49 | [isRecording, setIsRecording] | useState(false) |
| ../client/src/components/Chat/MessageInput.jsx:50 | [showEmojiPicker, setShowEmojiPicker] | useState(false) |
| ../client/src/components/Chat/MessageInput.jsx:51 | [showAttachMenu, setShowAttachMenu] | useState(false) |
| ../client/src/components/Chat/MessageInput.jsx:53 | [showCameraModal, setShowCameraModal] | useState(false) |
| ../client/src/components/Chat/MessageInput.jsx:54 | [showContactModal, setShowContactModal] | useState(false) |
| ../client/src/components/Chat/MessageInput.jsx:55 | [showPollModal, setShowPollModal] | useState(false) |
| ../client/src/components/Chat/MessageInput.jsx:56 | [showStickerPicker, setShowStickerPicker] | useState(false) |
| ../client/src/components/Chat/MessageInput.jsx:67 | [showTypingSetting, setShowTypingSetting] | useState(() =&gt; { return typeof window !== 'undefined' ? localStorage.getItem('nexchat_show_typing') !== 'false' : true; }) |

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Chat/MessageInput.jsx:83 | const showTyping = !isThread && channelTypers.length &gt; 0 && showTypingSetting; |
| ../client/src/components/Chat/MessageInput.jsx:100 | e?.preventDefault(); |
| ../client/src/components/Chat/MessageInput.jsx:101 | if (!content.trim() && media.length === 0) return; |
| ../client/src/components/Chat/MessageInput.jsx:105 | content: content.trim(), |
| ../client/src/components/Chat/MessageInput.jsx:143 | } catch (e) {} |
| ../client/src/components/Chat/MessageInput.jsx:172 | } catch (err) { |
| ../client/src/components/Chat/MessageInput.jsx:205 | } catch (err) { |
| ../client/src/components/Chat/MessageInput.jsx:215 | } catch (err) { |
| ../client/src/components/Chat/MessageInput.jsx:588 | cursor: (!content.trim() && media.length === 0) &#124;&#124; isUploading ? 'not-allowed' : 'pointer', |
| ../client/src/components/Chat/MessageInput.jsx:593 | opacity: (!content.trim() && media.length === 0) &#124;&#124; isUploading ? 0.6 : 1, |
| ../client/src/components/Chat/MessageInput.jsx:597 | disabled={(!content.trim() && media.length === 0) &#124;&#124; isUploading} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Chat/MessageInput.jsx:68 | localStorage.getItem('nexchat_show_typing') |
| ../client/src/components/Chat/MessageInput.jsx:75 | localStorage.getItem('nexchat_show_typing') |
| ../client/src/components/Chat/MessageInput.jsx:89 | socket.emit('typing-start', { channelId }) |
| ../client/src/components/Chat/MessageInput.jsx:94 | socket.emit('typing-stop', { channelId }) |
| ../client/src/components/Chat/MessageInput.jsx:120 | socket.emit('typing-stop', { channelId }) |
| ../client/src/components/Chat/MessageInput.jsx:125 | localStorage.getItem('nexchat_send_sound') |
| ../client/src/components/Chat/MessageInput.jsx:169 | api.uploadFile(token, file) |
| ../client/src/components/Chat/MessageInput.jsx:186 | navigator.mediaDevices.getUserMedia({ audio: true }) |
| ../client/src/components/Chat/MessageInput.jsx:203 | api.uploadFile(token, audioFile) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-040, API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
