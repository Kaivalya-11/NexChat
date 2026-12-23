# SCREEN-034 · Thread

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Thread

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Thread action → parent and replies → reply or close. Parent ID scopes history. Back dismisses thread.

**Evidence** ../client/src/components/Chat/ThreadDrawer.jsx:1–128, ../client/src/components/Chat/MessageInput.jsx:1–650, ../client/src/components/Chat/MessageList.jsx:1–331. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-034, FLOW-079 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-009 MessageInput, COMP-011 MessageList, COMP-014 ThreadDrawer

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-060 | COMP-009 | 023, 034, 068 | ../client/src/components/Chat/MessageInput.jsx:257 | button | "Remove uploaded attachment" | onClick={() =&gt; removeMedia(i)} | each media.map / media.length &gt; 0 |
| ELEMENT-061 | COMP-009 | 023, 034, 068 | ../client/src/components/Chat/MessageInput.jsx:297 | button | "Cancel reply" | onClick={() =&gt; setReplyingTo(null)} | replyingTo && !isThread |
| ELEMENT-062 | COMP-009 | 023, 034, 068 | ../client/src/components/Chat/MessageInput.jsx:304 | form | form | onSubmit={handleSend} | No explicit local guard identified |
| ELEMENT-063 | COMP-009 | 023, 025, 034 | ../client/src/components/Chat/MessageInput.jsx:320 | button | "Attach file" | onClick={() =&gt; setShowAttachMenu(!showAttachMenu)} | disabled={isUploading} |
| ELEMENT-064 | COMP-009 | 023, 025, 034 | ../client/src/components/Chat/MessageInput.jsx:366 | button | {item.label} | onClick={() =&gt; { setShowAttachMenu(false); if (item.accept && fileInputRef.current) { fileInputRef.current.accept = item.accept; fileInputRef.current.click(); } else if (item.action === 'camera') { setShowCameraModal(true); } else if (item.action === 'contact') { setShowContactModal(true); } else if (item.action === 'poll') { setShowPollModal(true); } else if (item.action === 'sticker… | each [ { icon: RiFileTextFill, label: 'Document', color: 'var(--accent-secondary)', accept: '.pdf,.doc,.docx,.txt,.csv,.zip,.rar,.xls,.xlsx,… / showAttachMenu |
| ELEMENT-065 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:429 | button | "Close sticker picker" | onClick={() =&gt; setShowStickerPicker(false)} | showStickerPicker |
| ELEMENT-066 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:435 | button | {`Send ${s.name} sticker`} | onClick={() =&gt; handleSendSticker(s.url)} | each STICKERS.map / showStickerPicker |
| ELEMENT-067 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:470 | input | input | onChange={handleFileChange} | No explicit local guard identified |
| ELEMENT-068 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:478 | textarea | {isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} | onChange={handleTyping} onKeyDown={(e) =&gt; { const enterToSend = typeof window !== 'undefined' ? localStorage.getItem('nexchat_enter_to_send') !== 'false' : true; if (enterToSend) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); } } else { if (e.key === 'Enter' && (e.ctrlKey &#124;&#124; e.metaKey)) { e.preventDefault(); handleSend(e); } } }} | disabled={isUploading &#124;&#124; isRecording} |
| ELEMENT-069 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:519 | button | "Add emoji" | onClick={() =&gt; setShowEmojiPicker(!showEmojiPicker)} | No explicit local guard identified |
| ELEMENT-070 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:530 | div | div | onClick={() =&gt; setShowEmojiPicker(false)} | showEmojiPicker |
| ELEMENT-071 | COMP-009 | 023, 027, 034 | ../client/src/components/Chat/MessageInput.jsx:556 | button | "Stop recording voice message" | onClick={stopRecording} | isRecording |
| ELEMENT-072 | COMP-009 | 023, 027, 034 | ../client/src/components/Chat/MessageInput.jsx:567 | button | "Record voice message" | onClick={startRecording} | !isRecording / disabled={isUploading} |
| ELEMENT-073 | COMP-009 | 023, 027, 034 | ../client/src/components/Chat/MessageInput.jsx:579 | button | "Send message" | type="submit" | disabled={(!content.trim() && media.length === 0) &#124;&#124; isUploading} |
| ELEMENT-074 | COMP-009 | 023, 034 | ../client/src/components/Chat/MessageInput.jsx:605 | CameraModal | CameraModal | onClose={() =&gt; setShowCameraModal(false)} | showCameraModal |
| ELEMENT-075 | COMP-009 | 023, 034 | ../client/src/components/Chat/MessageInput.jsx:615 | ContactModal | ContactModal | onClose={() =&gt; setShowContactModal(false)} | showContactModal |
| ELEMENT-076 | COMP-009 | 023, 034 | ../client/src/components/Chat/MessageInput.jsx:632 | PollModal | PollModal | onClose={() =&gt; setShowPollModal(false)} | showPollModal |
| ELEMENT-103 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:201 | button | "Copy selected messages" | onClick={handleCopy} | selectionMode |
| ELEMENT-104 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:204 | button | "Forward selected messages" | onClick={handleForward} | selectionMode |
| ELEMENT-105 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:207 | button | "Delete selected messages" | onClick={handleDelete} | selectionMode |
| ELEMENT-106 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:212 | button | "Cancel selection" | onClick={clearSelection} | selectionMode |
| ELEMENT-107 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:247 | button | "Unpin message" | onClick={() =&gt; unpinMessage(activeChannelId)} | pinnedMessages[activeChannelId] |
| ELEMENT-108 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:297 | MessageItem | MessageItem | onToggleSelect={toggleSelect} | each messages.map |
| ELEMENT-109 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:321 | ForwardModal | ForwardModal | onClose={() =&gt; setShowForwardModal(false)} | No explicit local guard identified |
| ELEMENT-120 | COMP-014 | 034 | ../client/src/components/Chat/ThreadDrawer.jsx:88 | button | "Close thread drawer" | onClick={() =&gt; setActiveThread(null)} | No explicit local guard identified |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-010 | ELEMENT-067 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:470 | input | type="file" multiple=true | onChange={handleFileChange} | No explicit local guard identified | Selected file(s) → multipart upload → attachment metadata. Server ceiling 50 MiB and feature gate, upload.js:19–31. |
| INPUT-011 | ELEMENT-068 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:478 | {isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} | placeholder={isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} value={content} | onChange={handleTyping} onKeyDown={(e) =&gt; { const enterToSend = typeof window !== 'undefined' ? localStorage.getItem('nexchat_enter_to_send') !== 'false' : true; if (enterToSend) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); } } else { if (e.key === 'Enter' && (e.ctrlKey &#124;&#124; e.metaKey)) { e.preventDefault(); handleSend(e); } } }} | disabled={isUploading &#124;&#124; isRecording} | Trimmed content → send-message.content → Message.content. Requires content or media. Draft cleared before send, MessageInput.jsx:99–121. |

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
| ../client/src/components/Chat/MessageList.jsx:24 | [hasMore, setHasMore] | useState(true) |
| ../client/src/components/Chat/MessageList.jsx:25 | [isFetchingOlder, setIsFetchingOlder] | useState(false) |
| ../client/src/components/Chat/MessageList.jsx:28 | [selectedMessages, setSelectedMessages] | useState(new Set()) |
| ../client/src/components/Chat/MessageList.jsx:29 | [showConfirmDelete, setShowConfirmDelete] | useState(false) |
| ../client/src/components/Chat/MessageList.jsx:30 | [showForwardModal, setShowForwardModal] | useState(false) |
| ../client/src/components/Chat/ThreadDrawer.jsx:15 | [replies, setReplies] | useState([]) |
| ../client/src/components/Chat/ThreadDrawer.jsx:16 | [loading, setLoading] | useState(false) |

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
| ../client/src/components/Chat/MessageInput.jsx:240 | {media.length &gt; 0 && ( |
| ../client/src/components/Chat/MessageInput.jsx:486 | e.preventDefault(); |
| ../client/src/components/Chat/MessageInput.jsx:491 | e.preventDefault(); |
| ../client/src/components/Chat/MessageInput.jsx:496 | placeholder={isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} |
| ../client/src/components/Chat/MessageInput.jsx:588 | cursor: (!content.trim() && media.length === 0) &#124;&#124; isUploading ? 'not-allowed' : 'pointer', |
| ../client/src/components/Chat/MessageInput.jsx:593 | opacity: (!content.trim() && media.length === 0) &#124;&#124; isUploading ? 0.6 : 1, |
| ../client/src/components/Chat/MessageInput.jsx:597 | disabled={(!content.trim() && media.length === 0) &#124;&#124; isUploading} |
| ../client/src/components/Chat/MessageList.jsx:123 | if (entries[0].isIntersecting && !loadingMessages && hasMore && messages.length &gt; 0) { |
| ../client/src/components/Chat/MessageList.jsx:146 | }).catch(() =&gt; { |
| ../client/src/components/Chat/MessageList.jsx:163 | if (loadingMessages && messages.length === 0) { |
| ../client/src/components/Chat/ThreadDrawer.jsx:23 | setLoading(true); |
| ../client/src/components/Chat/ThreadDrawer.jsx:27 | } catch (err) { |
| ../client/src/components/Chat/ThreadDrawer.jsx:30 | if (isMounted) setLoading(false); |
| ../client/src/components/Chat/ThreadDrawer.jsx:103 | {loading ? ( |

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
| ../client/src/components/Chat/MessageInput.jsx:483 | localStorage.getItem('nexchat_enter_to_send') |
| ../client/src/components/Chat/MessageList.jsx:110 | localStorage.getItem('nexchat_auto_scroll') |
| ../client/src/components/Chat/ThreadDrawer.jsx:25 | api.getThreadReplies(token, activeThread.id) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-024, API-025, API-026, API-027, API-040, API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
