# SCREEN-023 · Conversation

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Conversation

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Select channel ID → join, read history, compose, reply or inspect attachments. Header back returns home. Restricted or removed messages and empty history are separate states.

**Evidence** mobile-web/Conversation.jsx:1–125, ../client/src/components/Chat/ChatHeader.jsx:1–156, ../client/src/components/Chat/MessageList.jsx:1–331, ../client/src/components/Chat/MessageInput.jsx:1–650, ../client/src/components/Chat/MessageItem.jsx:1–724, ../client/src/components/Chat/PollMessage.jsx:1–123, ../client/src/context/ChatContext.jsx:1–429. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-023, FLOW-072, FLOW-073, FLOW-074, FLOW-077, FLOW-078, FLOW-079, FLOW-080, FLOW-081, FLOW-084 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-006 ChatHeader, COMP-009 MessageInput, COMP-010 MessageItem, COMP-011 MessageList, COMP-012 PollMessage, COMP-037 ChatProvider, COMP-040 ConversationFrame, COMP-041 DayDivider, COMP-042 ConversationHeader

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-043 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:75 | button | "Toggle navigation sidebar" | onClick={onToggleSidebar} | No explicit local guard identified |
| ELEMENT-044 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:95 | button | "Search conversation messages" | onClick={onOpenSearch} | No explicit local guard identified |
| ELEMENT-045 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:100 | button | "View channel members" | onClick={onToggleMembers} | channel.isGroup |
| ELEMENT-046 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:105 | button | {channel.isGroup ? "Channel Settings" : "Chat Settings"} | onClick={() =&gt; setShowSettingsModal(true)} | No explicit local guard identified |
| ELEMENT-047 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:115 | button | {channel.isGroup ? "Leave channel" : "Delete chat"} | onClick={() =&gt; { setConfirmConfig({ title: channel.isGroup ? `Leave Channel` : `Delete Chat`, message: channel.isGroup ? `Are you sure you want to leave #${channel.name}?` : `Are you sure you want to delete this chat?`, confirmText: channel.isGroup ? 'Leave' : 'Delete', isDanger: true, onConfirm: () =&gt; removeChannel(channel.id) }); }} | No explicit local guard identified |
| ELEMENT-048 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:137 | ChannelSettingsModal | ChannelSettingsModal | onClose={() =&gt; setShowSettingsModal(false)} | showSettingsModal |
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
| ELEMENT-077 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:137 | motion.div | motion.div | onClick={() =&gt; setPreviewMedia({ url: mediaItem.url, fileName: mediaItem.fileName &#124;&#124; 'Photo', fileType: 'image', fileSize: mediaItem.fileSize })} | No explicit local guard identified |
| ELEMENT-078 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:159 | audio | audio | controls=true | No explicit local guard identified |
| ELEMENT-079 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:164 | motion.div | motion.div | onClick={() =&gt; setPreviewMedia({ url: mediaItem.url, fileName: mediaItem.fileName &#124;&#124; 'Video', fileType: 'video', fileSize: mediaItem.fileSize })} | No explicit local guard identified |
| ELEMENT-080 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:165 | video | {mediaItem.fileName &#124;&#124; 'Chat video attachment'} | controls=true | No explicit local guard identified |
| ELEMENT-081 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:180 | div | div | onClick={() =&gt; setPreviewMedia({ url: mediaItem.url, fileName: mediaItem.fileName &#124;&#124; 'Document', fileType: 'document', fileSize: mediaItem.fileSize })} | No explicit local guard identified |
| ELEMENT-082 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:201 | motion.div | motion.div | onClick={() =&gt; setPreviewMedia({ url: message.content, fileName: 'Sticker / GIF', fileType: 'image', contentType: 'sticker' })} | No explicit local guard identified |
| ELEMENT-083 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:244 | button | Message Contact | onClick={async () =&gt; { try { const dm = await api.getOrCreateDM(token, contactData.userId); refreshChannels(); setChannelId(dm.id); } catch (err) { if(err.code!=='REQUEST_REQUIRED')alert(err.message); } }} | contactData.userId && contactData.userId !== user.id |
| ELEMENT-084 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:270 | div | {isSelected ? &lt;RiCheckboxCircleLine size={24} /&gt; : &lt;RiCheckboxBlankCircleLine size={24} /&gt;} | onClick={() =&gt; onToggleSelect && onToggleSelect(message.id)} | selectionMode |
| ELEMENT-085 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:277 | motion.div | {showActions && !showEmojiPicker && ( &lt;div style={{ position: 'fixed', inset: 0, zIndex: 40 }} onTouchStart={(e) =&gt; { se… | onClick={(e) =&gt; { if (selectionMode && onToggleSelect) { onToggleSelect(message.id); } }} onTouchStart={(e) =&gt; { if (e.touches.length === 1) { touchPosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; touchTimerRef.current = setTimeout(() =&gt; { setShowActions(true); try { navigator.vibrate && navigator.vibrate(50); } catch (e) {} }, 450); } }} onTouchMove={(e) =… | No explicit local guard identified |
| ELEMENT-086 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:387 | motion.div | "Click to jump to quoted message" | onClick={() =&gt; { if (message.quote.messageId) { const target = document.getElementById(`message-${message.quote.messageId}`); if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'center' }); target.style.transition = 'background-color 0.3s ease'; target.style.backgroundColor = 'var(--bg-active)'; setTimeout(() =&gt; { target.style.backgroundColor = 'transparent'; }, 1200)… | message.quote |
| ELEMENT-087 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:478 | button | button | onClick={() =&gt; setShowMediaCollapsed(prev =&gt; !prev)} | !autoPreview / message.media && message.media.length &gt; 0 |
| ELEMENT-088 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:512 | motion.button | {`${hasReacted ? 'Remove' : 'Add'} ${emoji} reaction (${users.length})`} | onClick={() =&gt; handleReaction(emoji)} | each Object.entries(message.reactions).map / message.reactions && Object.keys(message.reactions).length &gt; 0 |
| ELEMENT-089 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:542 | motion.div | motion.div | onClick={() =&gt; setActiveThread(message)} | message.replyCount &gt; 0 |
| ELEMENT-090 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:562 | div | div | onTouchStart={(e) =&gt; { setShowActions(false); }} | showActions && !showEmojiPicker |
| ELEMENT-091 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:587 | motion.button | "React with thumbs up" | onClick={(e) =&gt; { e.stopPropagation(); handleReaction('👍'); setShowActions(false); }} | No explicit local guard identified |
| ELEMENT-092 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:590 | motion.button | "React with heart" | onClick={(e) =&gt; { e.stopPropagation(); handleReaction('❤️'); setShowActions(false); }} | No explicit local guard identified |
| ELEMENT-093 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:595 | motion.button | "Add reaction" | onClick={(e) =&gt; { e.preventDefault(); e.stopPropagation(); setShowEmojiPicker(true); }} | No explicit local guard identified |
| ELEMENT-094 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:617 | div | div | onClick={e =&gt; e.stopPropagation()} | showEmojiPicker && typeof document !== 'undefined' |
| ELEMENT-095 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:647 | motion.button | "Reply to message" | onClick={(e) =&gt; { e.stopPropagation(); setReplyingTo(message); setShowActions(false); }} | No explicit local guard identified |
| ELEMENT-096 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:651 | button | "Report message" | onClick={e=&gt;{ e.stopPropagation();setShowActions(false); window.dispatchEvent(new CustomEvent('open-social',{detail:{tab:'Privacy',report:message.id}})); }} | !isOwn |
| ELEMENT-097 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:655 | button | "Block sender" | onClick={e=&gt;{ e.stopPropagation();setShowActions(false); window.dispatchEvent(new CustomEvent('open-social',{detail:{tab:'Privacy',block:message.sender}})); }} | !isOwn |
| ELEMENT-098 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:661 | motion.button | "Reply privately" | onClick={async () =&gt; { try { setShowActions(false); const dm = await api.getOrCreateDM(token, message.sender.id); refreshChannels(); setChannelId(dm.id); setTimeout(() =&gt; setReplyingTo(message), 0); } catch (err) { if(err.code!=='REQUEST_REQUIRED')alert(err.message); } }} | !isOwn && currentChannel?.isGroup |
| ELEMENT-099 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:675 | motion.button | "Reply in thread" | onClick={(e) =&gt; { e.stopPropagation(); setActiveThread(message); setShowActions(false); }} | No explicit local guard identified |
| ELEMENT-100 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:679 | motion.button | "Select message" | onClick={(e) =&gt; { e.stopPropagation(); onToggleSelect && onToggleSelect(message.id); setShowActions(false); }} | No explicit local guard identified |
| ELEMENT-101 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:682 | motion.button | "Pin message" | onClick={(e) =&gt; { e.stopPropagation(); pinMessage(activeChannelId, message); setShowActions(false); }} | No explicit local guard identified |
| ELEMENT-102 | COMP-010 | 023, 032 | ../client/src/components/Chat/MessageItem.jsx:687 | motion.button | "Delete message" | onClick={(e) =&gt; { e.stopPropagation(); setShowActions(false); setConfirmConfig({ title: 'Delete Message', message: 'Are you sure you want to delete this message? This action cannot be undone.', confirmText: 'Delete', isDanger: true, onConfirm: () =&gt; removeMessage(message.id) }); }} | isOwn &#124;&#124; currentChannel?.admins?.includes(user?.id) &#124;&#124; … |
| ELEMENT-103 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:201 | button | "Copy selected messages" | onClick={handleCopy} | selectionMode |
| ELEMENT-104 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:204 | button | "Forward selected messages" | onClick={handleForward} | selectionMode |
| ELEMENT-105 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:207 | button | "Delete selected messages" | onClick={handleDelete} | selectionMode |
| ELEMENT-106 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:212 | button | "Cancel selection" | onClick={clearSelection} | selectionMode |
| ELEMENT-107 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:247 | button | "Unpin message" | onClick={() =&gt; unpinMessage(activeChannelId)} | pinnedMessages[activeChannelId] |
| ELEMENT-108 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:297 | MessageItem | MessageItem | onToggleSelect={toggleSelect} | each messages.map |
| ELEMENT-109 | COMP-011 | 023, 034 | ../client/src/components/Chat/MessageList.jsx:321 | ForwardModal | ForwardModal | onClose={() =&gt; setShowForwardModal(false)} | No explicit local guard identified |
| ELEMENT-110 | COMP-012 | 023, 031 | ../client/src/components/Chat/PollMessage.jsx:64 | div | div | onClick={() =&gt; handlePollVote(idx)} | each poll.options.map |
| ELEMENT-292 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:106 | button | "Back to chats" | onClick={back} | No explicit local guard identified |
| ELEMENT-293 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:115 | button | "Conversation options" | onClick={()=&gt;setExpanded(!expanded)} | aria-expanded={expanded} |
| ELEMENT-294 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:118 | div | div | onClick={()=&gt;setExpanded(false)} | expanded |
| ELEMENT-295 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:119 | div | {children} | onClick={e=&gt;{ if(e.target instanceof Element && e.target.closest('button'))setExpanded(false); }} | expanded |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-010 | ELEMENT-067 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:470 | input | type="file" multiple=true | onChange={handleFileChange} | No explicit local guard identified | Selected file(s) → multipart upload → attachment metadata. Server ceiling 50 MiB and feature gate, upload.js:19–31. |
| INPUT-011 | ELEMENT-068 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:478 | {isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} | placeholder={isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} value={content} | onChange={handleTyping} onKeyDown={(e) =&gt; { const enterToSend = typeof window !== 'undefined' ? localStorage.getItem('nexchat_enter_to_send') !== 'false' : true; if (enterToSend) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); } } else { if (e.key === 'Enter' && (e.ctrlKey &#124;&#124; e.metaKey)) { e.preventDefault(); handleSend(e); } } }} | disabled={isUploading &#124;&#124; isRecording} | Trimmed content → send-message.content → Message.content. Requires content or media. Draft cleared before send, MessageInput.jsx:99–121. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Chat/ChatHeader.jsx:28 | [confirmConfig, setConfirmConfig] | useState(null) |
| ../client/src/components/Chat/ChatHeader.jsx:29 | [showSettingsModal, setShowSettingsModal] | useState(false) |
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
| ../client/src/components/Chat/MessageItem.jsx:61 | [showActions, setShowActions] | useState(false) |
| ../client/src/components/Chat/MessageItem.jsx:62 | [showEmojiPicker, setShowEmojiPicker] | useState(false) |
| ../client/src/components/Chat/MessageItem.jsx:63 | [confirmConfig, setConfirmConfig] | useState(null) |
| ../client/src/components/Chat/MessageItem.jsx:64 | [showMediaCollapsed, setShowMediaCollapsed] | useState(false) |
| ../client/src/components/Chat/MessageItem.jsx:72 | [clockFormat, setClockFormat] | useState(() =&gt; { return typeof window !== 'undefined' ? (localStorage.getItem('nexchat_clock_format') &#124;&#124; '12h') : '12h'; }) |
| ../client/src/components/Chat/MessageItem.jsx:75 | [markdownEnabled, setMarkdownEnabled] | useState(() =&gt; { return typeof window !== 'undefined' ? localStorage.getItem('nexchat_markdown_enabled') !== 'false' : true; }) |
| ../client/src/components/Chat/MessageItem.jsx:78 | [autoPreview, setAutoPreview] | useState(() =&gt; { return typeof window !== 'undefined' ? localStorage.getItem('nexchat_auto_preview') !== 'false' : true; }) |
| ../client/src/components/Chat/MessageList.jsx:24 | [hasMore, setHasMore] | useState(true) |
| ../client/src/components/Chat/MessageList.jsx:25 | [isFetchingOlder, setIsFetchingOlder] | useState(false) |
| ../client/src/components/Chat/MessageList.jsx:28 | [selectedMessages, setSelectedMessages] | useState(new Set()) |
| ../client/src/components/Chat/MessageList.jsx:29 | [showConfirmDelete, setShowConfirmDelete] | useState(false) |
| ../client/src/components/Chat/MessageList.jsx:30 | [showForwardModal, setShowForwardModal] | useState(false) |
| ../client/src/context/ChatContext.jsx:13 | [channels, setChannels] | useState([]) |
| ../client/src/context/ChatContext.jsx:14 | [activeChannelId, setActiveChannelId] | useState(null) |
| ../client/src/context/ChatContext.jsx:15 | [messages, setMessages] | useState([]) |
| ../client/src/context/ChatContext.jsx:16 | [typingUsers, setTypingUsers] | useState({}) |
| ../client/src/context/ChatContext.jsx:17 | [unreadCounts, setUnreadCounts] | useState({}) |
| ../client/src/context/ChatContext.jsx:18 | [activeThread, setActiveThread] | useState(null) |
| ../client/src/context/ChatContext.jsx:19 | [replyingTo, setReplyingTo] | useState(null) |
| ../client/src/context/ChatContext.jsx:20 | [searchQuery, setSearchQuery] | useState('') |
| ../client/src/context/ChatContext.jsx:21 | [loadingMessages, setLoadingMessages] | useState(false) |
| ../client/src/context/ChatContext.jsx:22 | [notifications, setNotifications] | useState([]) |
| ../client/src/context/ChatContext.jsx:23 | [previewMedia, setPreviewMedia] | useState(null) |
| ../client/src/context/ChatContext.jsx:24 | [pinnedMessages, setPinnedMessages] | useState({}) |
| mobile-web/Conversation.jsx:80 | [expanded,setExpanded] | useState(false) |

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
| ../client/src/components/Chat/MessageItem.jsx:106 | const isMediaOnly = !hasText && message.media?.length &gt; 0 && !message.quote; |
| ../client/src/components/Chat/MessageItem.jsx:110 | const isReadByAll = message.readBy?.length &gt;= totalChannelMembers; |
| ../client/src/components/Chat/MessageItem.jsx:111 | const isReadBySome = message.readBy?.length &gt; 1; |
| ../client/src/components/Chat/MessageItem.jsx:112 | const isDeliveredBySome = message.deliveredTo?.length &gt; 1; |
| ../client/src/components/Chat/MessageItem.jsx:133 | const isVideo = mediaItem.fileType === 'video' &#124;&#124; (mediaItem.fileName && /\.(mp4&#124;webm&#124;mov&#124;mkv)$/i.test(mediaItem.fileName)); |
| ../client/src/components/Chat/MessageItem.jsx:224 | catch (e) { contactData = { name: message.content }; } |
| ../client/src/components/Chat/MessageItem.jsx:250 | } catch (err) { if(err.code!=='REQUEST_REQUIRED')alert(err.message); } |
| ../client/src/components/Chat/MessageItem.jsx:307 | try { navigator.vibrate && navigator.vibrate(50); } catch (e) {} |
| ../client/src/components/Chat/MessageItem.jsx:471 | {message.media && message.media.length &gt; 0 && ( |
| ../client/src/components/Chat/MessageItem.jsx:507 | {message.reactions && Object.keys(message.reactions).length &gt; 0 && ( |
| ../client/src/components/Chat/MessageItem.jsx:595 | &lt;motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="btn-icon" style={{ padding: '6px' }} onClick={(e) =&gt; { e.preventDefault(); e.stopPropagation(); setShowEmojiPicker(true); }}… |
| ../client/src/components/Chat/MessageItem.jsx:668 | } catch (err) { |
| ../client/src/components/Chat/MessageList.jsx:123 | if (entries[0].isIntersecting && !loadingMessages && hasMore && messages.length &gt; 0) { |
| ../client/src/components/Chat/MessageList.jsx:146 | }).catch(() =&gt; { |
| ../client/src/components/Chat/MessageList.jsx:163 | if (loadingMessages && messages.length === 0) { |
| ../client/src/components/Chat/PollMessage.jsx:20 | } catch (e) { |
| ../client/src/context/ChatContext.jsx:31 | if (data.length &gt; 0) { |
| ../client/src/context/ChatContext.jsx:38 | } catch (err) { |
| ../client/src/context/ChatContext.jsx:65 | } catch (err) { |
| ../client/src/context/ChatContext.jsx:216 | return remaining.length &gt; 0 ? remaining[0].id : null; |
| ../client/src/context/ChatContext.jsx:273 | } catch (err) { |
| ../client/src/context/ChatContext.jsx:283 | if (activeChannelId === channelId) setActiveChannelId(remaining.length &gt; 0 ? remaining[0].id : null); |
| ../client/src/context/ChatContext.jsx:289 | } catch (err) { |
| ../client/src/context/ChatContext.jsx:358 | catch(e) { return m; } |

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
| ../client/src/components/Chat/MessageItem.jsx:73 | localStorage.getItem('nexchat_clock_format') |
| ../client/src/components/Chat/MessageItem.jsx:76 | localStorage.getItem('nexchat_markdown_enabled') |
| ../client/src/components/Chat/MessageItem.jsx:79 | localStorage.getItem('nexchat_auto_preview') |
| ../client/src/components/Chat/MessageItem.jsx:86 | localStorage.getItem('nexchat_clock_format') |
| ../client/src/components/Chat/MessageItem.jsx:89 | localStorage.getItem('nexchat_markdown_enabled') |
| ../client/src/components/Chat/MessageItem.jsx:92 | localStorage.getItem('nexchat_auto_preview') |
| ../client/src/components/Chat/MessageItem.jsx:247 | api.getOrCreateDM(token, contactData.userId) |
| ../client/src/components/Chat/MessageItem.jsx:664 | api.getOrCreateDM(token, message.sender.id) |
| ../client/src/components/Chat/MessageList.jsx:110 | localStorage.getItem('nexchat_auto_scroll') |
| ../client/src/context/ChatContext.jsx:29 | api.getChannels(token) |
| ../client/src/context/ChatContext.jsx:53 | api.getMessages(token, channelId, before) |
| ../client/src/context/ChatContext.jsx:60 | socket.emit('mark-channel-delivered', { channelId }) |
| ../client/src/context/ChatContext.jsx:61 | socket.emit('mark-read', { channelId }) |
| ../client/src/context/ChatContext.jsx:74 | socket.emit('join-channel', activeChannelId) |
| ../client/src/context/ChatContext.jsx:87 | Notification.requestPermission() |
| ../client/src/context/ChatContext.jsx:92 | socket.emit('mark-delivered', { messageId: msg.id, channelId: msg.channelId }) |
| ../client/src/context/ChatContext.jsx:106 | localStorage.getItem('nexchat_read_receipts') |
| ../client/src/context/ChatContext.jsx:108 | socket.emit('mark-read', { channelId: activeChannelId }) |
| ../client/src/context/ChatContext.jsx:112 | localStorage.getItem('nexchat_sound_enabled') |
| ../client/src/context/ChatContext.jsx:115 | localStorage.getItem('nexchat_dm_alerts') |
| ../client/src/context/ChatContext.jsx:117 | localStorage.getItem('nexchat_mention_alerts') |
| ../client/src/context/ChatContext.jsx:271 | api.deleteMessage(token, messageId) |
| ../client/src/context/ChatContext.jsx:272 | socket.emit('delete-message', { messageId, channelId: activeChannelId }) |
| ../client/src/context/ChatContext.jsx:287 | api.deleteChannel(token, channelId) |
| ../client/src/context/ChatContext.jsx:288 | socket.emit('delete-channel', { channelId }) |
| ../client/src/context/ChatContext.jsx:318 | socket.emit('send-message', messageData, (response) =&gt; { if (messageData.channelId === activeChannelId) { if (response?.success) { setMessages(prev =&gt; prev.map(m =&gt; m.id === tempId ? response.message : m)); } el… |
| ../client/src/context/ChatContext.jsx:348 | socket.emit('toggle-reaction', { messageId, emoji, channelId }) |
| ../client/src/context/ChatContext.jsx:378 | socket.emit('vote-poll', { messageId, optionIndex, channelId }) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-024, API-025, API-026, API-027, API-040, API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
