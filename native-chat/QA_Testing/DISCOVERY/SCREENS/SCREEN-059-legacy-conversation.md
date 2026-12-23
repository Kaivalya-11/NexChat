# SCREEN-059 · Legacy conversation

Source only, runtime blocked · Native fallback · Android target, iOS not exercised.

**Path** /chat

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Fallback channel ID → history and composer → back. Unknown channel can return to list.

**Evidence** src/app/chat.jsx:1–110, src/components/Chat/ChatHeader.jsx:1–143, src/components/Chat/MessageInput.jsx:1–335, src/components/Chat/MessageList.jsx:1–196, src/components/Chat/MessageItem.jsx:1–362, src/components/UI/ConfirmModal.jsx:1–66. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-059 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-063 ChatScreen, COMP-066 ChatHeader, COMP-067 MessageInput, COMP-068 MessageItem, COMP-069 PollMessageBlock, COMP-070 MessageList, COMP-071 ListEmptyComponent, COMP-072 ListHeaderComponent, COMP-073 ListFooterComponent, COMP-078 ConfirmModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-357 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:82 | TextInput | {{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} | onChangeText={setValue} | panel |
| ELEMENT-358 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:86 | Button | "Save" | onPress={submit} | panel !== 'search' / panel / disabled={busy &#124;&#124; !value.trim()} |
| ELEMENT-359 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:87 | Button | "Close" | onPress={() =&gt; open(null)} | panel |
| ELEMENT-360 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:93 | Sidebar | Sidebar | onOpenProfile={account} onOpenSettings={account} onSelectChannel={() =&gt; open(null)} | !id |
| ELEMENT-361 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:96 | Button | "Back to conversations" | onPress={back} | id === 'friends' / !!id |
| ELEMENT-362 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:97 | FriendsView | FriendsView | onMessage={enter} | id === 'friends' / !!id |
| ELEMENT-363 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:101 | ChatHeader | ChatHeader | onToggleSidebar={back} onOpenSearch={() =&gt; open('search')} onToggleMembers={members} | channels.some(channel =&gt; channel.id === id) / !id === 'friends' / !!id |
| ELEMENT-364 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:105 | Button | "Back to conversations" | onPress={back} | !channels.some(channel =&gt; channel.id === id) / !id === 'friends' / !!id |
| ELEMENT-370 | COMP-066 | 059 | src/components/Chat/ChatHeader.jsx:51 | TouchableOpacity | TouchableOpacity | onPress={onToggleSidebar} | No explicit local guard identified |
| ELEMENT-371 | COMP-066 | 059 | src/components/Chat/ChatHeader.jsx:68 | TouchableOpacity | TouchableOpacity | onPress={onOpenSearch} | No explicit local guard identified |
| ELEMENT-372 | COMP-066 | 059 | src/components/Chat/ChatHeader.jsx:72 | TouchableOpacity | TouchableOpacity | onPress={onToggleMembers} | channel.isGroup |
| ELEMENT-373 | COMP-066 | 059 | src/components/Chat/ChatHeader.jsx:76 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setShowSettingsModal(true)} | No explicit local guard identified |
| ELEMENT-374 | COMP-066 | 059 | src/components/Chat/ChatHeader.jsx:79 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { setConfirmConfig({ title: channel.isGroup ? 'Leave Channel' : 'Delete Chat', message: channel.isGroup ? `Are you sure you want to leave #${channel.name}?` : `Are you sure you want to delete this chat?`, confirmText: channel.isGroup ? 'Leave' : 'Delete', isDanger: true, onConfirm: () =&gt; removeChannel(channel.id), }); }} | No explicit local guard identified |
| ELEMENT-375 | COMP-066 | 059 | src/components/Chat/ChatHeader.jsx:93 | Modal | Modal | onRequestClose={() =&gt; setShowSettingsModal(false)} | No explicit local guard identified |
| ELEMENT-376 | COMP-066 | 059 | src/components/Chat/ChatHeader.jsx:94 | View | View | onClick={() =&gt; setShowSettingsModal(false)} | No explicit local guard identified |
| ELEMENT-377 | COMP-066 | 059 | src/components/Chat/ChatHeader.jsx:95 | View | View | onClick={(e) =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-378 | COMP-066 | 059 | src/components/Chat/ChatHeader.jsx:98 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setShowSettingsModal(false)} | No explicit local guard identified |
| ELEMENT-379 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:152 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; removeMedia(i)} | each media.map / media.length &gt; 0 |
| ELEMENT-380 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:168 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setReplyingTo(null)} | replyingTo && !isThread |
| ELEMENT-381 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:176 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setShowAttachMenu(!showAttachMenu)} | disabled={isUploading} |
| ELEMENT-382 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:191 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { setShowAttachMenu(false); if (item.action === 'camera') { alert('Camera capture not available in this build'); } else if (item.action === 'contact') { alert('Contact sharing not available in this build'); } else if (item.action === 'poll') { alert('Poll creation not available in this build'); } else if (item.action === 'sticker') { setShowStickerPicker(true); } }} | each [ { label: 'Document', icon: '📄', action: 'file' }, { label: 'Photos & videos', icon: '🖼️', action: 'image' }, { label: 'Camera', ico… / showAttachMenu |
| ELEMENT-383 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:214 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setShowStickerPicker(false)} | showStickerPicker |
| ELEMENT-384 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:221 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleSendSticker(item.url)} | showStickerPicker |
| ELEMENT-385 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:233 | TextInput | {isUploading ? 'Uploading…' : isRecording ? 'Recording voice note…' : 'Type a message…'} | onChangeText={handleTyping} | editable={!isUploading && !isRecording} |
| ELEMENT-386 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:244 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setShowEmojiPicker(!showEmojiPicker)} | No explicit local guard identified |
| ELEMENT-387 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:252 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { setContent((prev) =&gt; prev + item); setShowEmojiPicker(false); }} | showEmojiPicker |
| ELEMENT-388 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:266 | TouchableOpacity | TouchableOpacity | onPress={stopRecording} | isRecording |
| ELEMENT-389 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:270 | TouchableOpacity | TouchableOpacity | onPress={startRecording} | !isRecording / disabled={isUploading} |
| ELEMENT-390 | COMP-067 | 059 | src/components/Chat/MessageInput.jsx:274 | TouchableOpacity | TouchableOpacity | onPress={handleSend} | disabled={(!content.trim() && media.length === 0) &#124;&#124; isUploading} |
| ELEMENT-391 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:59 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; {}} | No explicit local guard identified |
| ELEMENT-392 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:78 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; {}} | No explicit local guard identified |
| ELEMENT-393 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:89 | TouchableOpacity | TouchableOpacity | implicit or delegated | No explicit local guard identified |
| ELEMENT-394 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:108 | TouchableOpacity | TouchableOpacity | implicit or delegated | No explicit local guard identified |
| ELEMENT-395 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:127 | TouchableOpacity | TouchableOpacity | onPress={async () =&gt; { try { const dm = await require('../../services/api').getOrCreateDM(token, contactData.userId); refreshChannels(); setChannelId(dm.id); } catch (err) { alert('Failed to start DM with contact'); } }} | contactData.userId && contactData.userId !== user.id |
| ELEMENT-396 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:149 | TouchableOpacity | {isSelected ? &lt;Text style={[styles.checkboxIcon, { color: '#3b82f6' }]}&gt;🔘&lt;/Text&gt; : &lt;Text style={[styles.checkb… | onPress={() =&gt; onToggleSelect && onToggleSelect(message.id)} | selectionMode |
| ELEMENT-397 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:153 | Pressable | Pressable | onPress={() =&gt; { if (selectionMode && onToggleSelect) onToggleSelect(message.id); }} | No explicit local guard identified |
| ELEMENT-398 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:194 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleReaction(emoji)} | each Object.entries(message.reactions).map / message.reactions && Object.keys(message.reactions).length &gt; 0 |
| ELEMENT-399 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:209 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setActiveThread(message)} | message.replyCount &gt; 0 |
| ELEMENT-400 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:218 | Pressable | Pressable | onPress={() =&gt; setShowActions(false)} | showActions |
| ELEMENT-401 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:221 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { handleReaction('👍'); setShowActions(false); }} | No explicit local guard identified |
| ELEMENT-402 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:224 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { handleReaction('❤️'); setShowActions(false); }} | No explicit local guard identified |
| ELEMENT-403 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:227 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setShowEmojiPicker(true)} | No explicit local guard identified |
| ELEMENT-404 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:230 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { setReplyingTo(message); setShowActions(false); }} | No explicit local guard identified |
| ELEMENT-405 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:233 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setActiveThread(message)} | No explicit local guard identified |
| ELEMENT-406 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:236 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { onToggleSelect && onToggleSelect(message.id); setShowActions(false); }} | No explicit local guard identified |
| ELEMENT-407 | COMP-068 | 059 | src/components/Chat/MessageItem.jsx:240 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { setShowActions(false); setConfirmConfig({ title: 'Delete Message', message: 'Are you sure you want to delete this message?', confirmText: 'Delete', isDanger: true, onConfirm: () =&gt; removeMessage(message.id), }); }} | isOwn |
| ELEMENT-408 | COMP-069 | 059 | src/components/Chat/MessageItem.jsx:283 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleVote(i)} | No explicit local guard identified |
| ELEMENT-409 | COMP-070 | 059 | src/components/Chat/MessageList.jsx:65 | MessageItem | MessageItem | onToggleSelect={toggleSelect} | No explicit local guard identified |
| ELEMENT-410 | COMP-070 | 059 | src/components/Chat/MessageList.jsx:99 | TouchableOpacity | TouchableOpacity | onPress={handleCopy} | selectionMode |
| ELEMENT-411 | COMP-070 | 059 | src/components/Chat/MessageList.jsx:102 | TouchableOpacity | TouchableOpacity | onPress={handleForward} | selectionMode |
| ELEMENT-412 | COMP-070 | 059 | src/components/Chat/MessageList.jsx:105 | TouchableOpacity | TouchableOpacity | onPress={handleDelete} | selectionMode |
| ELEMENT-413 | COMP-070 | 059 | src/components/Chat/MessageList.jsx:109 | TouchableOpacity | TouchableOpacity | onPress={clearSelection} | selectionMode |
| ELEMENT-414 | COMP-070 | 059 | src/components/Chat/MessageList.jsx:128 | FlatList | FlatList | onEndReached={() =&gt; { if (!isFetchingOlder && hasMore && activeChannelId) { setIsFetchingOlder(true); loadMessages(activeChannelId, messages[0]?.createdAt).then((count) =&gt; { if (count === 0 &#124;&#124; count &lt; 40) setHasMore(false); setIsFetchingOlder(false); }).catch(() =&gt; setIsFetchingOlder(false)); } }} onEndReachedThreshold={0.5} | No explicit local guard identified |
| ELEMENT-442 | COMP-078 | 059 | src/components/UI/ConfirmModal.jsx:10 | Modal | Modal | onRequestClose={onCancel} | No explicit local guard identified |
| ELEMENT-443 | COMP-078 | 059 | src/components/UI/ConfirmModal.jsx:17 | SafeAreaView | SafeAreaView | onClick={onCancel} | No explicit local guard identified |
| ELEMENT-444 | COMP-078 | 059 | src/components/UI/ConfirmModal.jsx:18 | View | View | onClick={(e) =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-445 | COMP-078 | 059 | src/components/UI/ConfirmModal.jsx:22 | TouchableOpacity | TouchableOpacity | onPress={onCancel} | No explicit local guard identified |
| ELEMENT-446 | COMP-078 | 059 | src/components/UI/ConfirmModal.jsx:25 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { onConfirm(); onCancel(); }} | No explicit local guard identified |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-044 | ELEMENT-357 | 057, 058, 059, 060 | src/app/chat.jsx:82 | {{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} | placeholder={{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} value={value} autoFocus=true | onChangeText={setValue} | panel | Panel-specific value → local search, channel name or statusText. |
| INPUT-048 | ELEMENT-385 | 059 | src/components/Chat/MessageInput.jsx:233 | {isUploading ? 'Uploading…' : isRecording ? 'Recording voice note…' : 'Type a message…'} | placeholder={isUploading ? 'Uploading…' : isRecording ? 'Recording voice note…' : 'Type a message…'} value={content} multiline=true | onChangeText={handleTyping} | editable={!isUploading && !isRecording} | Legacy composer → send-message. Verify separately from WebView. |

| Source | State | Default or options |
| --- | --- | --- |
| src/app/chat.jsx:19 | [panel, setPanel] | useState(null) |
| src/app/chat.jsx:20 | [value, setValue] | useState('') |
| src/app/chat.jsx:21 | [busy, setBusy] | useState(false) |
| src/components/Chat/ChatHeader.jsx:14 | [confirmConfig, setConfirmConfig] | useState(null) |
| src/components/Chat/ChatHeader.jsx:15 | [showSettingsModal, setShowSettingsModal] | useState(false) |
| src/components/Chat/MessageInput.jsx:10 | STICKERS | [ { id: 'cat-love', name: 'Cat Love', url: '[origin omitted] }, { id: 'pepe-hype', name: 'Pepe Hype', url: '[origin omitted] }, { id: 'doge-cool', name: 'Doge Cool', url: '[origin omitted] }, { id: 'mind-blown', name: 'Mind Blown', url: '[origin omitted] }, { id: 'fire-lit', name: 'Fire', url: '[origin omitted] }, { id: 'thumbs-up', name: 'Thumbs Up', url: '[origin omitted] }, { id: 'party-blob', name: 'Party Blob', url: '[origin omitted] }, { id: 'pika-shock', name: 'Pikachu', url: '[origin omitted] }, ] |
| src/components/Chat/MessageInput.jsx:26 | [content, setContent] | useState('') |
| src/components/Chat/MessageInput.jsx:27 | [media, setMedia] | useState([]) |
| src/components/Chat/MessageInput.jsx:28 | [isUploading, setIsUploading] | useState(false) |
| src/components/Chat/MessageInput.jsx:29 | [isRecording, setIsRecording] | useState(false) |
| src/components/Chat/MessageInput.jsx:30 | [showAttachMenu, setShowAttachMenu] | useState(false) |
| src/components/Chat/MessageInput.jsx:31 | [showStickerPicker, setShowStickerPicker] | useState(false) |
| src/components/Chat/MessageInput.jsx:32 | [showEmojiPicker, setShowEmojiPicker] | useState(false) |
| src/components/Chat/MessageItem.jsx:10 | REACTIONS | ['👍', '❤️', '🔥', '😂', '😮', '🎉'] |
| src/components/Chat/MessageItem.jsx:16 | [showActions, setShowActions] | useState(false) |
| src/components/Chat/MessageItem.jsx:17 | [showEmojiPicker, setShowEmojiPicker] | useState(false) |
| src/components/Chat/MessageItem.jsx:18 | [confirmConfig, setConfirmConfig] | useState(null) |
| src/components/Chat/MessageItem.jsx:268 | [voted, setVoted] | useState(false) |
| src/components/Chat/MessageList.jsx:15 | [hasMore, setHasMore] | useState(true) |
| src/components/Chat/MessageList.jsx:16 | [isFetchingOlder, setIsFetchingOlder] | useState(false) |
| src/components/Chat/MessageList.jsx:17 | [selectedMessages, setSelectedMessages] | useState(new Set()) |
| src/components/Chat/MessageList.jsx:18 | [showConfirmDelete, setShowConfirmDelete] | useState(false) |

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| src/app/chat.jsx:41 | if (busy) return; |
| src/app/chat.jsx:42 | setBusy(true); |
| src/app/chat.jsx:46 | : await api.createChannel(token, { name: value.trim(), description: '', members: [] }); |
| src/app/chat.jsx:50 | } catch (error) { |
| src/app/chat.jsx:51 | Alert.alert('Could not open conversation', error.message); |
| src/app/chat.jsx:53 | setBusy(false); |
| src/app/chat.jsx:57 | const account = () =&gt; Alert.alert(user.username, user.statusText &#124;&#124; user.status &#124;&#124; 'Signed in', [ |
| src/app/chat.jsx:64 | Alert.alert('Members', data.members.map(member =&gt; member.username &#124;&#124; member).join('\n')); |
| src/app/chat.jsx:65 | } catch (error) { |
| src/app/chat.jsx:66 | Alert.alert('Could not load members', error.message); |
| src/app/chat.jsx:72 | await updateProfile( { statusText: value.trim() }); |
| src/app/chat.jsx:74 | } catch (error) { |
| src/app/chat.jsx:75 | Alert.alert('Could not update status', error.message); |
| src/app/chat.jsx:86 | {panel !== 'search' && &lt;Button title="Save" disabled={busy &#124;&#124; !value.trim()} onPress={submit} /&gt;} |
| src/components/Chat/MessageInput.jsx:38 | const showTyping = !isThread && channelTypers.length &gt; 0; |
| src/components/Chat/MessageInput.jsx:54 | if (!content.trim() && media.length === 0) return; |
| src/components/Chat/MessageInput.jsx:57 | content: content.trim(), |
| src/components/Chat/MessageInput.jsx:86 | } catch (err) { |
| src/components/Chat/MessageInput.jsx:87 | Alert.alert('Error uploading file', err.message); |
| src/components/Chat/MessageInput.jsx:110 | } catch (err) { |
| src/components/Chat/MessageInput.jsx:111 | Alert.alert('Failed to upload voice note', err.message); |
| src/components/Chat/MessageInput.jsx:119 | } catch (err) { |
| src/components/Chat/MessageInput.jsx:120 | Alert.alert('Microphone access denied or not available'); |
| src/components/Chat/MessageInput.jsx:143 | {media.length &gt; 0 && ( |
| src/components/Chat/MessageInput.jsx:237 | placeholder={isUploading ? 'Uploading…' : isRecording ? 'Recording voice note…' : 'Type a message…'} |
| src/components/Chat/MessageInput.jsx:274 | &lt;TouchableOpacity style={[styles.sendButton, ((!content.trim() && media.length === 0) &#124;&#124; isUploading) && styles.sendDisabled]} onPress={handleSend} disabled={(!content.trim() && media.length === 0)… |
| src/components/Chat/MessageItem.jsx:29 | const isMediaOnly = !hasText && message.media?.length &gt; 0 && !message.quote; |
| src/components/Chat/MessageItem.jsx:33 | const isReadByAll = message.readBy?.length &gt;= totalChannelMembers; |
| src/components/Chat/MessageItem.jsx:34 | const isReadBySome = message.readBy?.length &gt; 1; |
| src/components/Chat/MessageItem.jsx:35 | const isDeliveredBySome = message.deliveredTo?.length &gt; 1; |
| src/components/Chat/MessageItem.jsx:55 | const isVideo = mediaItem.fileType === 'video' &#124;&#124; (mediaItem.fileName && /\.(mp4&#124;webm&#124;mov&#124;mkv)$/i.test(mediaItem.fileName)); |
| src/components/Chat/MessageItem.jsx:116 | catch (e) { contactData = { name: message.content }; } |
| src/components/Chat/MessageItem.jsx:132 | } catch (err) { alert('Failed to start DM with contact'); } |
| src/components/Chat/MessageItem.jsx:183 | {message.media && message.media.length &gt; 0 && ( |
| src/components/Chat/MessageItem.jsx:189 | {message.reactions && Object.keys(message.reactions).length &gt; 0 && ( |
| src/components/Chat/MessageItem.jsx:267 | catch (e) { poll = { question: message.content, options: [] }; } |
| src/components/Chat/MessageList.jsx:129 | data={query ? messages.filter(m =&gt; m.content?.toLowerCase().includes(query.toLowerCase())) : messages} |
| src/components/Chat/MessageList.jsx:143 | }).catch(() =&gt; setIsFetchingOlder(false)); |

## Integration evidence

Native layout. Verify hardware back, keyboard avoidance, activity indicators, safe areas and native alerts independently.

| Trigger location | Call or event |
| --- | --- |
| src/app/chat.jsx:45 | api.getOrCreateDM(token, friendId) |
| src/app/chat.jsx:46 | api.createChannel(token, { name: value.trim(), description: '', members: [] }) |
| src/app/chat.jsx:63 | api.getChannelDetails(token, id) |
| src/components/Chat/MessageInput.jsx:43 | socket.emit('typing-start', { channelId }) |
| src/components/Chat/MessageInput.jsx:46 | socket.emit('typing-stop', { channelId }) |
| src/components/Chat/MessageInput.jsx:69 | socket.emit('typing-stop', { channelId }) |
| src/components/Chat/MessageInput.jsx:84 | api.uploadFile(token, file) |
| src/components/Chat/MessageInput.jsx:99 | navigator.mediaDevices.getUserMedia({ audio: true }) |
| src/components/Chat/MessageInput.jsx:108 | api.uploadFile(token, audioFile) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-007, API-008, API-009, API-010, API-011, API-012, API-013, API-014, API-015, API-016, API-024, API-025, API-026, API-027, API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
