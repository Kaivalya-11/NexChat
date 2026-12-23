# SCREEN-032 · Message actions

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Message actions

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Long press message → quick reactions or available actions. Ownership and permissions gate actions. Dismiss or choose action. Verify restricted messages separately.

**Evidence** mobile-web/MessageActions.jsx:1–79, ../client/src/components/Chat/MessageItem.jsx:1–724. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-032, FLOW-079 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-010 MessageItem, COMP-053 MessageActions

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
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
| ELEMENT-334 | COMP-053 | 032 | mobile-web/MessageActions.jsx:51 | dialog | "Message actions" | onTouchStart={e=&gt;e.stopPropagation()} onPointerDown={e=&gt;e.stopPropagation()} onClick={e=&gt;{e.stopPropagation();if(e.target===e.currentTarget)close();}} | No explicit local guard identified |
| ELEMENT-335 | COMP-053 | 032 | mobile-web/MessageActions.jsx:57 | button | "Back to reactions" | onClick={()=&gt;setPicking(false)} | picking |
| ELEMENT-336 | COMP-053 | 032 | mobile-web/MessageActions.jsx:62 | button | "Close message actions" | onClick={close} | No explicit local guard identified |
| ELEMENT-337 | COMP-053 | 032 | mobile-web/MessageActions.jsx:69 | button | {'React with '+label} | onClick={()=&gt;onReact(emoji)} | each quick.map / !picking / aria-pressed={!!message.reactions?.[emoji]?.includes(user.id)} |
| ELEMENT-338 | COMP-053 | 032 | mobile-web/MessageActions.jsx:72 | button | "Add reaction" | onClick={()=&gt;setPicking(true)} | !picking |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Chat/MessageItem.jsx:61 | [showActions, setShowActions] | useState(false) |
| ../client/src/components/Chat/MessageItem.jsx:62 | [showEmojiPicker, setShowEmojiPicker] | useState(false) |
| ../client/src/components/Chat/MessageItem.jsx:63 | [confirmConfig, setConfirmConfig] | useState(null) |
| ../client/src/components/Chat/MessageItem.jsx:64 | [showMediaCollapsed, setShowMediaCollapsed] | useState(false) |
| ../client/src/components/Chat/MessageItem.jsx:72 | [clockFormat, setClockFormat] | useState(() =&gt; { return typeof window !== 'undefined' ? (localStorage.getItem('nexchat_clock_format') &#124;&#124; '12h') : '12h'; }) |
| ../client/src/components/Chat/MessageItem.jsx:75 | [markdownEnabled, setMarkdownEnabled] | useState(() =&gt; { return typeof window !== 'undefined' ? localStorage.getItem('nexchat_markdown_enabled') !== 'false' : true; }) |
| ../client/src/components/Chat/MessageItem.jsx:78 | [autoPreview, setAutoPreview] | useState(() =&gt; { return typeof window !== 'undefined' ? localStorage.getItem('nexchat_auto_preview') !== 'false' : true; }) |
| mobile-web/MessageActions.jsx:6 | quick | [ ['👍','thumbs up'], ['❤️','heart'], ['😂','laugh'], ['😮','surprise'], ['🔥','fire'] ] |
| mobile-web/MessageActions.jsx:14 | [picking,setPicking] | useState(false) |

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| mobile-web/MessageActions.jsx:33 | event.preventDefault(); |
| mobile-web/MessageActions.jsx:54 | onCancel={e=&gt;{e.preventDefault();close();}}&gt; |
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

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Chat/MessageItem.jsx:73 | localStorage.getItem('nexchat_clock_format') |
| ../client/src/components/Chat/MessageItem.jsx:76 | localStorage.getItem('nexchat_markdown_enabled') |
| ../client/src/components/Chat/MessageItem.jsx:79 | localStorage.getItem('nexchat_auto_preview') |
| ../client/src/components/Chat/MessageItem.jsx:86 | localStorage.getItem('nexchat_clock_format') |
| ../client/src/components/Chat/MessageItem.jsx:89 | localStorage.getItem('nexchat_markdown_enabled') |
| ../client/src/components/Chat/MessageItem.jsx:92 | localStorage.getItem('nexchat_auto_preview') |
| ../client/src/components/Chat/MessageItem.jsx:247 | api.getOrCreateDM(token, contactData.userId) |
| ../client/src/components/Chat/MessageItem.jsx:664 | api.getOrCreateDM(token, message.sender.id) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-024, API-025, API-026, API-027, API-028, API-029, API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
