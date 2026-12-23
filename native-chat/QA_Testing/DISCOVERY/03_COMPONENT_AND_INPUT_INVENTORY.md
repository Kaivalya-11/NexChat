# Controls and forms

All references are relative to the native-chat root. Screen suffix 001 means SCREEN-001. Source patterns count once per JSX declaration, with named option expansions counted separately. Dynamic users, rows, stickers, reactions and repeated options are parameterized. ID reuse denotes the same declaration. Structural buttons, enclosing forms, handlers and inputs can overlap. Component counts are named JSX owners and generated option groups, not DOM nodes. Screen mappings are candidate occurrences based on source blocks. Shared functions, conditions, removed upstream controls and alternate branches require the guards and mobile build overrides in 00 and 06. Absence of a captured guard is not proof of enablement.

## Component register

| Component | Owner | Definition | Screen suffixes |
| --- | --- | --- | --- |
| COMP-001 | ChatLayout | ../client/src/App.jsx:28 | 001 |
| COMP-002 | App | ../client/src/App.jsx:174 | 001 |
| COMP-003 | AuthModal | ../client/src/components/Auth/AuthModal.jsx:14 | 002, 003, 070 |
| COMP-004 | ProfileModal | ../client/src/components/Auth/ProfileModal.jsx:39 | 061 |
| COMP-005 | CameraModal | ../client/src/components/Chat/CameraModal.jsx:6 | 028 |
| COMP-006 | ChatHeader | ../client/src/components/Chat/ChatHeader.jsx:23 | 023, 024 |
| COMP-007 | ContactModal | ../client/src/components/Chat/ContactModal.jsx:7 | 029 |
| COMP-008 | MemberDrawer | ../client/src/components/Chat/MemberDrawer.jsx:10 | 036 |
| COMP-009 | MessageInput | ../client/src/components/Chat/MessageInput.jsx:41 | 023, 025, 026, 027, 034, 068 |
| COMP-010 | MessageItem | ../client/src/components/Chat/MessageItem.jsx:57 | 023, 032 |
| COMP-011 | MessageList | ../client/src/components/Chat/MessageList.jsx:17 | 023, 034 |
| COMP-012 | PollMessage | ../client/src/components/Chat/PollMessage.jsx:13 | 023, 031 |
| COMP-013 | PollModal | ../client/src/components/Chat/PollModal.jsx:4 | 030 |
| COMP-014 | ThreadDrawer | ../client/src/components/Chat/ThreadDrawer.jsx:11 | 034 |
| COMP-015 | VideoStream | ../client/src/components/Chat/VideoCallModal.jsx:19 | 039 |
| COMP-016 | VideoCallModal | ../client/src/components/Chat/VideoCallModal.jsx:91 | 039, 064, 065 |
| COMP-017 | FriendsView | ../client/src/components/Friends/FriendsView.jsx:8 | 062 |
| COMP-018 | ChannelSettingsModal | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:24 | 022, 067 |
| COMP-019 | CreateChannelModal | ../client/src/components/Sidebar/CreateChannelModal.jsx:9 | 021 |
| COMP-020 | Sidebar | ../client/src/components/Sidebar/Sidebar.jsx:28 | 063 |
| COMP-021 | StartDMModal | ../client/src/components/Sidebar/StartDMModal.jsx:9 | 020 |
| COMP-022 | UserProfilePanel | ../client/src/components/Sidebar/UserProfilePanel.jsx:16 | 063 |
| COMP-024 | Scanner | ../client/src/components/Social/SocialHub.jsx:39 | 049 |
| COMP-025 | SocialHub | ../client/src/components/Social/SocialHub.jsx:131 | 042, 043, 044, 045, 046, 047, 048, 049, 050, 051, 052, 053, 054, 066 |
| COMP-026 | AnnouncementBanner | ../client/src/components/UI/AnnouncementBanner.jsx:54 | 041 |
| COMP-027 | AppSettingsModal | ../client/src/components/UI/AppSettingsModal.jsx:25 | 015, 016, 017, 018, 019 |
| COMP-029 | ConfirmModal | ../client/src/components/UI/ConfirmModal.jsx:4 | 040 |
| COMP-030 | ConnectionBanner | ../client/src/components/UI/ConnectionBanner.jsx:5 | 041 |
| COMP-031 | ForwardModal | ../client/src/components/UI/ForwardModal.jsx:6 | 033 |
| COMP-032 | MediaPreviewModal | ../client/src/components/UI/MediaPreviewModal.jsx:17 | 035 |
| COMP-033 | NotificationDrawer | ../client/src/components/UI/NotificationDrawer.jsx:6 | 037 |
| COMP-034 | SearchModal | ../client/src/components/UI/SearchModal.jsx:8 | 038, 069 |
| COMP-035 | AuthProvider | ../client/src/context/AuthContext.jsx:6 | 001, 002, 003, 070 |
| COMP-036 | CallProvider | ../client/src/context/CallContext.jsx:16 | 039, 064, 065 |
| COMP-037 | ChatProvider | ../client/src/context/ChatContext.jsx:9 | 023 |
| COMP-038 | SocketProvider | ../client/src/context/SocketContext.jsx:7 | 041 |
| COMP-040 | ConversationFrame | mobile-web/Conversation.jsx:13 | 023, 024 |
| COMP-041 | DayDivider | mobile-web/Conversation.jsx:67 | 023, 024 |
| COMP-042 | ConversationHeader | mobile-web/Conversation.jsx:79 | 023, 024 |
| COMP-043 | Discover | mobile-web/Discover.jsx:10 | 009 |
| COMP-044 | Avatar | mobile-web/Dock.jsx:20 | 013 |
| COMP-045 | Dock | mobile-web/Dock.jsx:90 | 004, 005, 007, 010 |
| COMP-048 | Workspace | mobile-web/Dock.jsx:147 | 004, 005 |
| COMP-049 | InboxFilters | mobile-web/Dock.jsx:214 | 005, 006 |
| COMP-050 | Inbox | mobile-web/Dock.jsx:257 | 005 |
| COMP-051 | Profile | mobile-web/Dock.jsx:321 | 008 |
| COMP-052 | Friends | mobile-web/Dock.jsx:363 | 010, 011, 012 |
| COMP-053 | MessageActions | mobile-web/MessageActions.jsx:10 | 032 |
| COMP-054 | Settings | mobile-web/Settings.jsx:20 | 013, 014, 015, 016, 017, 018, 019 |
| COMP-055 | CirclesIcon | mobile-web/SocialPages.jsx:4 | 042, 044, 047 |
| COMP-056 | EmptyState | mobile-web/SocialPages.jsx:17 | 042, 044, 047 |
| COMP-057 | CreateLabel | mobile-web/SocialPages.jsx:26 | 042, 044, 047 |
| COMP-058 | RequestInfo | mobile-web/SocialPages.jsx:30 | 042, 044, 047 |
| COMP-059 | entry.jsx | mobile-web/entry.jsx:1 | 001 |
| COMP-061 | RootLayout | src/app/_layout.jsx:12 | 001, 055 |
| COMP-062 | LegacyLayout | src/app/_layout.jsx:20 | 001, 055 |
| COMP-063 | ChatScreen | src/app/chat.jsx:16 | 057, 058, 059, 060 |
| COMP-064 | IndexScreen | src/app/index.jsx:7 | 055 |
| COMP-065 | LoginScreen | src/app/login.jsx:10 | 056 |
| COMP-066 | ChatHeader | src/components/Chat/ChatHeader.jsx:10 | 059 |
| COMP-067 | MessageInput | src/components/Chat/MessageInput.jsx:21 | 059 |
| COMP-068 | MessageItem | src/components/Chat/MessageItem.jsx:12 | 059 |
| COMP-069 | PollMessageBlock | src/components/Chat/MessageItem.jsx:264 | 059 |
| COMP-070 | MessageList | src/components/Chat/MessageList.jsx:11 | 059 |
| COMP-071 | ListEmptyComponent | src/components/Chat/MessageList.jsx:77 | 059 |
| COMP-072 | ListHeaderComponent | src/components/Chat/MessageList.jsx:85 | 059 |
| COMP-073 | ListFooterComponent | src/components/Chat/MessageList.jsx:89 | 059 |
| COMP-074 | FriendsView | src/components/Friends/FriendsView.jsx:9 | 060 |
| COMP-075 | MobileClient | src/components/MobileClient.jsx:33 | 001 |
| COMP-077 | Sidebar | src/components/Sidebar/Sidebar.jsx:10 | 057 |
| COMP-078 | ConfirmModal | src/components/UI/ConfirmModal.jsx:6 | 059 |
| COMP-079 | AuthProvider | src/context/AuthContext.jsx:9 | 056 |
| COMP-083 | Generated controls and options | mobile-web/Dock.jsx:211 | 006, 007, 010 |
| COMP-084 | Generated controls and options | mobile-web/Settings.jsx:10 | 013 |
| COMP-085 | Generated controls and options | mobile-web/build.cjs:211 | 025, 024 |
| COMP-086 | Generated controls and options | ../client/src/components/Social/SocialHub.jsx:645 | 047 |

## Control register

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-001 | COMP-001 | 001 | ../client/src/App.jsx:74 | Sidebar | Sidebar | onOpenProfile={() =&gt; setIsProfileModalOpen(true)} onOpenSearch={() =&gt; setIsSearchModalOpen(true)} onOpenSettings={() =&gt; setIsSettingsModalOpen(true)} onToggleTheme={toggleTheme} onSelectChannel={() =&gt; setIsSidebarOpen(false)} | No explicit local guard identified |
| ELEMENT-002 | COMP-001 | 001 | ../client/src/App.jsx:86 | motion.div | motion.div | onClick={() =&gt; setIsSidebarOpen(false)} | isSidebarOpen |
| ELEMENT-003 | COMP-001 | 001 | ../client/src/App.jsx:104 | ChatHeader | ChatHeader | onToggleSidebar={() =&gt; setIsSidebarOpen(!isSidebarOpen)} onToggleMembers={() =&gt; setIsMemberDrawerOpen(!isMemberDrawerOpen)} onOpenSearch={() =&gt; setIsSearchModalOpen(true)} onToggleNotifications={() =&gt; setIsNotificationDrawerOpen(!isNotificationDrawerOpen)} | activeChannelId / !activeChannelId === 'friends' |
| ELEMENT-004 | COMP-001 | 001 | ../client/src/App.jsx:117 | MemberDrawer | MemberDrawer | onClose={() =&gt; setIsMemberDrawerOpen(false)} | isMemberDrawerOpen / activeChannelId / !activeChannelId === 'friends' |
| ELEMENT-005 | COMP-001 | 001 | ../client/src/App.jsx:121 | NotificationDrawer | NotificationDrawer | onClose={() =&gt; setIsNotificationDrawerOpen(false)} | isNotificationDrawerOpen / activeChannelId / !activeChannelId === 'friends' |
| ELEMENT-006 | COMP-001 | 001 | ../client/src/App.jsx:127 | button | "Toggle navigation menu" | onClick={() =&gt; setIsSidebarOpen(!isSidebarOpen)} | !activeChannelId / !activeChannelId === 'friends' |
| ELEMENT-007 | COMP-001 | 001 | ../client/src/App.jsx:146 | ProfileModal | ProfileModal | onClose={() =&gt; setIsProfileModalOpen(false)} | isProfileModalOpen |
| ELEMENT-008 | COMP-001 | 001 | ../client/src/App.jsx:151 | AppSettingsModal | AppSettingsModal | onToggleTheme={toggleTheme} onOpenProfile={() =&gt; { setIsSettingsModalOpen(false); setIsProfileModalOpen(true); }} onClose={() =&gt; setIsSettingsModalOpen(false)} | isSettingsModalOpen |
| ELEMENT-009 | COMP-001 | 001 | ../client/src/App.jsx:166 | SearchModal | SearchModal | onClose={() =&gt; setIsSearchModalOpen(false)} | isSearchModalOpen |
| ELEMENT-010 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:179 | form | {!isLogin && ( &lt;motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0,… | onSubmit={handleSubmit} | No explicit local guard identified |
| ELEMENT-011 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:197 | input | "Username" | onChange={e =&gt; setUsername(e.target.value)} | required=true |
| ELEMENT-012 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:226 | input | "user@example.com" | onChange={e =&gt; setEmail(e.target.value)} | !isLogin / required={!isLogin} |
| ELEMENT-013 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:255 | input | "••••••••••••" | onChange={e =&gt; setPassword(e.target.value)} | required=true |
| ELEMENT-014 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:270 | div | div | onClick={() =&gt; setBindTerminal(!bindTerminal)} | No explicit local guard identified |
| ELEMENT-015 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:300 | button | button | type="submit" | disabled={loading} |
| ELEMENT-016 | COMP-003 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:336 | button | {isLogin ? "Don't have an account? Sign up" : "Already have an account? Log in"} | onClick={() =&gt; setIsLogin(!isLogin)} | No explicit local guard identified |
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
| ELEMENT-037 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:82 | button | "Switch Camera" | onClick={() =&gt; setFacingMode(prev =&gt; prev === 'user' ? 'environment' : 'user')} | !capturedImage |
| ELEMENT-038 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:91 | button | "Close camera modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-039 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:108 | video | "Camera preview" | implicit or delegated | !capturedImage / !cameraErr |
| ELEMENT-040 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:122 | button | Retake | onClick={() =&gt; setCapturedImage(null)} | capturedImage / disabled={isUploading} |
| ELEMENT-041 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:125 | button | {isUploading ? 'Uploading...' : 'Attach Photo'} | onClick={uploadPhoto} | capturedImage / disabled={isUploading} |
| ELEMENT-042 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:130 | button | Capture Photo | onClick={snapPhoto} | !capturedImage / disabled={!!cameraErr} |
| ELEMENT-043 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:75 | button | "Toggle navigation sidebar" | onClick={onToggleSidebar} | No explicit local guard identified |
| ELEMENT-044 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:95 | button | "Search conversation messages" | onClick={onOpenSearch} | No explicit local guard identified |
| ELEMENT-045 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:100 | button | "View channel members" | onClick={onToggleMembers} | channel.isGroup |
| ELEMENT-046 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:105 | button | {channel.isGroup ? "Channel Settings" : "Chat Settings"} | onClick={() =&gt; setShowSettingsModal(true)} | No explicit local guard identified |
| ELEMENT-047 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:115 | button | {channel.isGroup ? "Leave channel" : "Delete chat"} | onClick={() =&gt; { setConfirmConfig({ title: channel.isGroup ? `Leave Channel` : `Delete Chat`, message: channel.isGroup ? `Are you sure you want to leave #${channel.name}?` : `Are you sure you want to delete this chat?`, confirmText: channel.isGroup ? 'Leave' : 'Delete', isDanger: true, onConfirm: () =&gt; removeChannel(channel.id) }); }} | No explicit local guard identified |
| ELEMENT-048 | COMP-006 | 023, 024 | ../client/src/components/Chat/ChatHeader.jsx:137 | ChannelSettingsModal | ChannelSettingsModal | onClose={() =&gt; setShowSettingsModal(false)} | showSettingsModal |
| ELEMENT-049 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:35 | button | "Close contact modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-050 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:42 | input | "Search users..." | onChange={e =&gt; setContactSearch(e.target.value)} | No explicit local guard identified |
| ELEMENT-051 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:55 | div | div | onClick={() =&gt; onSendContact({ name: u.username, email: u.email, avatar: u.avatar, userId: u.id, phone: u.phone &#124;&#124; '+1 (555) 019-2834' })} | each usersList .filter(u =&gt; u.id !== user.id && u.username.toLowerCase().includes(contactSearch.toLowerCase())) .map |
| ELEMENT-052 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:84 | input | "Full Name" | onChange={e =&gt; setCustomContactName(e.target.value)} | No explicit local guard identified |
| ELEMENT-053 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:91 | input | "Phone Number / Email" | onChange={e =&gt; setCustomContactPhone(e.target.value)} | No explicit local guard identified |
| ELEMENT-054 | COMP-007 | 029 | ../client/src/components/Chat/ContactModal.jsx:98 | button | Send Custom Contact | onClick={() =&gt; onSendContact({ name: customContactName.trim(), phone: customContactPhone.trim() &#124;&#124; '+1 (555) 000-0000' })} | disabled={!customContactName.trim()} |
| ELEMENT-055 | COMP-008 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:98 | button | "Close members drawer" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-056 | COMP-008 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:112 | select | {nonMembers.map(u =&gt; ( &lt;option key={u.id} value={u.id} style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-ma… | onChange={e =&gt; setSelectedUserId(e.target.value)} | isAdmin |
| ELEMENT-057 | COMP-008 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:133 | button | Add | onClick={handleAddMember} | isAdmin |
| ELEMENT-058 | COMP-008 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:150 | button | Cancel | onClick={() =&gt; setSelectedUserId('')} | isAdmin |
| ELEMENT-059 | COMP-008 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:243 | button | {`Remove member ${member.username}`} | onClick={() =&gt; handleRemoveMember(member.id)} | isAdmin && member.id !== currentUser?.id && member.id !== channel.owner / each membersData.map |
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
| ELEMENT-111 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:39 | button | "Close poll modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-112 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:44 | form | form | onSubmit={handleSubmit} | No explicit local guard identified |
| ELEMENT-113 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:49 | input | "Poll question" | onChange={e =&gt; setPollQuestion(e.target.value)} | No explicit local guard identified |
| ELEMENT-114 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:66 | input | {`Option ${i + 1}`} | onChange={e =&gt; { const next = [...pollOptions]; next[i] = e.target.value; setPollOptions(next); }} | each pollOptions.map |
| ELEMENT-115 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:79 | button | {`Remove option ${i + 1}`} | onClick={() =&gt; setPollOptions(pollOptions.filter((_, idx) =&gt; idx !== i))} | pollOptions.length &gt; 2 / each pollOptions.map |
| ELEMENT-116 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:87 | button | Add Option | onClick={() =&gt; setPollOptions([...pollOptions, ''])} | pollOptions.length &lt; 10 |
| ELEMENT-117 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:98 | input | "allowMultiple" | onChange={e =&gt; setAllowMultiple(e.target.checked)} | No explicit local guard identified |
| ELEMENT-118 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:111 | button | Cancel | onClick={onClose} | No explicit local guard identified |
| ELEMENT-119 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:114 | button | Create Poll | type="submit" | No explicit local guard identified |
| ELEMENT-120 | COMP-014 | 034 | ../client/src/components/Chat/ThreadDrawer.jsx:88 | button | "Close thread drawer" | onClick={() =&gt; setActiveThread(null)} | No explicit local guard identified |
| ELEMENT-121 | COMP-015 | 039 | ../client/src/components/Chat/VideoCallModal.jsx:44 | video | {isLocal ? "Your video stream" : `${username}'s video stream`} | implicit or delegated | hasVideoTrack |
| ELEMENT-122 | COMP-016 | 039, 064 | ../client/src/components/Chat/VideoCallModal.jsx:160 | button | "Decline incoming call" | onClick={declineCall} | No explicit local guard identified |
| ELEMENT-123 | COMP-016 | 039, 064 | ../client/src/components/Chat/VideoCallModal.jsx:180 | button | "Accept incoming call" | onClick={acceptCall} | No explicit local guard identified |
| ELEMENT-124 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:226 | button | "Expand video call from picture-in-picture" | onClick={() =&gt; setIsMinimized(false)} | No explicit local guard identified |
| ELEMENT-125 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:260 | button | "Minimize video call to picture-in-picture" | onClick={() =&gt; setIsMinimized(true)} | No explicit local guard identified |
| ELEMENT-126 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:314 | button | {isMicMuted ? 'Unmute Microphone' : 'Mute Microphone'} | onClick={toggleMic} | No explicit local guard identified |
| ELEMENT-127 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:335 | button | {isCameraOff ? 'Turn Camera On' : 'Turn Camera Off'} | onClick={toggleCamera} | No explicit local guard identified |
| ELEMENT-128 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:356 | button | {isScreenSharing ? 'Stop Screen Share' : 'Share Screen'} | onClick={toggleScreenShare} | No explicit local guard identified |
| ELEMENT-129 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:377 | button | "End Call" | onClick={endCall} | No explicit local guard identified |
| ELEMENT-130 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:121 | button | All Friends | onClick={() =&gt; setActiveTab('all')} | No explicit local guard identified |
| ELEMENT-131 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:127 | button | Requests {requests.incoming.length &gt; 0 && ( &lt;span style={{ position: 'absolute', top: '-4px', right: '-4px', backgroundC… | onClick={() =&gt; setActiveTab('requests')} | No explicit local guard identified |
| ELEMENT-132 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:138 | button | Add Friend | onClick={() =&gt; setActiveTab('add')} | No explicit local guard identified |
| ELEMENT-133 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:157 | button | Find people on NexChat to start connecting. | onClick={() =&gt; setActiveTab('add')} | friends.length === 0 / activeTab === 'all' |
| ELEMENT-134 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:180 | button | {`Remove friend ${f.username}`} | onClick={() =&gt; handleRemoveFriend(f.id)} | each friends.map / !friends.length === 0 / activeTab === 'all' |
| ELEMENT-135 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:217 | button | {`Accept friend request from ${r.user.username}`} | onClick={() =&gt; handleAcceptRequest(r.id)} | each requests.incoming.map / requests.incoming.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-136 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:225 | button | {`Decline friend request from ${r.user.username}`} | onClick={() =&gt; handleDeclineRequest(r.id)} | each requests.incoming.map / requests.incoming.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-137 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:258 | button | {`Cancel friend request to ${r.user.username}`} | onClick={() =&gt; handleDeclineRequest(r.id)} | each requests.outgoing.map / requests.outgoing.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-138 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:294 | input | "Search by username" | onChange={e =&gt; setSearchQuery(e.target.value)} | activeTab === 'add' |
| ELEMENT-139 | COMP-017 | 062 | ../client/src/components/Friends/FriendsView.jsx:323 | button | Send Request | onClick={() =&gt; handleSendRequest(u.id)} | each searchResults.map / !loading && searchResults.length &gt; 0 / activeTab === 'add' |
| ELEMENT-140 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:201 | motion.div | {/* Confirmation Modal */} | onClick={onClose} | No explicit local guard identified |
| ELEMENT-141 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:220 | motion.div | {/* Modal Header */} {/* Tab Selector for Group Channels */} {isGroup && ( &lt;div style={{ display: 'flex', borderBottom: '1p… | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-142 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:271 | button | "Close settings modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-143 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:295 | button | General Info | onClick={() =&gt; setActiveTab('general')} | isGroup |
| ELEMENT-144 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:311 | button | Members ( {details?.members?.length &#124;&#124; channel.members?.length &#124;&#124; 0} ) | onClick={() =&gt; setActiveTab('members')} | isGroup |
| ELEMENT-145 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:400 | button | Delete Direct Message Chat | onClick={handleDeleteOrLeave} | !isGroup / !error / !loading |
| ELEMENT-146 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:429 | form | {isAdmin && ( &lt;div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}&gt; &lt;button type="submit" disabled={sa… | onSubmit={handleSaveDetails} | activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-147 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:436 | input | input | onChange={(e) =&gt; setChannelName(e.target.value)} | activeTab === 'general' / !!isGroup / !error / !loading / disabled={!isAdmin} |
| ELEMENT-148 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:458 | textarea | "Add channel topic or description..." | onChange={(e) =&gt; setChannelDesc(e.target.value)} | activeTab === 'general' / !!isGroup / !error / !loading / disabled={!isAdmin} |
| ELEMENT-149 | COMP-018 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:480 | button | {savingDetails ? 'Saving...' : 'Save Changes'} | type="submit" | isAdmin / activeTab === 'general' / !!isGroup / !error / !loading / disabled={savingDetails} |
| ELEMENT-150 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:514 | button | {isOwner ? 'Delete Channel' : 'Leave Channel'} | onClick={handleDeleteOrLeave} | activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-151 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:553 | select | {availableUsers.map(u =&gt; ( &lt;option key={u.id} value={u.id}&gt;@{u.username}&lt;/option&gt; ))} | onChange={(e) =&gt; setSelectedAddUserId(e.target.value)} | isAdmin && availableUsers.length &gt; 0 / !activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-152 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:572 | button | Add | onClick={handleAddMember} | isAdmin && availableUsers.length &gt; 0 / !activeTab === 'general' / !!isGroup / !error / !loading / disabled={!selectedAddUserId &#124;&#124; addingMember} |
| ELEMENT-153 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:649 | button | {memberIsAdmin ? 'Demote' : 'Make Admin'} | onClick={() =&gt; handleToggleAdmin(m.id, memberIsAdmin)} | isAdmin && !isCurrent && !memberIsOwner / each (details?.members &#124;&#124; []).map / !activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-154 | COMP-018 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:664 | button | "Remove Member" | onClick={() =&gt; handleRemoveMember(m.id, m.username)} | isAdmin && !isCurrent && !memberIsOwner / each (details?.members &#124;&#124; []).map / !activeTab === 'general' / !!isGroup / !error / !loading |
| ELEMENT-155 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:56 | motion.div | motion.div | onClick={onClose} | No explicit local guard identified |
| ELEMENT-156 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:64 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-157 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:75 | button | "Close create channel modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-158 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:78 | form | form | onSubmit={handleCreate} | No explicit local guard identified |
| ELEMENT-159 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:83 | input | "e.g. engineering" | onChange={e =&gt; setName(e.target.value)} | required=true |
| ELEMENT-160 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:96 | input | "What's this channel about?" | onChange={e =&gt; setDescription(e.target.value)} | No explicit local guard identified |
| ELEMENT-161 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:113 | motion.div | motion.div | onClick={() =&gt; toggleUser(u.id)} | each users.map / !users.length === 0 / !loading |
| ELEMENT-162 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:142 | button | Cancel | onClick={onClose} | No explicit local guard identified |
| ELEMENT-163 | COMP-019 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:143 | motion.button | {submitting ? 'Creating...' : 'Create Channel'} | type="submit" | disabled={!name.trim() &#124;&#124; submitting} |
| ELEMENT-164 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:124 | button | Discover | onClick={()=&gt;openSocial()} | No explicit local guard identified |
| ELEMENT-165 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:126 | button | Chat requests | onClick={()=&gt;openSocial('Requests')} | pending&gt;0 |
| ELEMENT-166 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:131 | motion.div | motion.div | onKeyDown={activateRow} onClick={() =&gt; handleSelect('friends')} | aria-pressed={activeChannelId === 'friends'} |
| ELEMENT-167 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:156 | motion.button | "Create channel" | onClick={() =&gt; setShowCreateChannel(true)} | No explicit local guard identified |
| ELEMENT-168 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:172 | button | Create Channel | onClick={() =&gt; setShowCreateChannel(true)} | groupChannels.length === 0 |
| ELEMENT-169 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:185 | motion.div | {hasUnread && ( &lt;motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="unread-badge" style={{ backgroundColor… | onKeyDown={activateRow} onClick={() =&gt; handleSelect(c.id)} | each groupChannels.map / !groupChannels.length === 0 |
| ELEMENT-170 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:228 | button | "Channel Settings" | onClick={(e) =&gt; { e.stopPropagation(); setSelectedChannelForSettings(c); setShowChannelSettings(true); }} | isActive / each groupChannels.map / !groupChannels.length === 0 |
| ELEMENT-171 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:250 | motion.button | "Start direct message" | onClick={() =&gt; setShowStartDM(true)} | No explicit local guard identified |
| ELEMENT-172 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:266 | button | Start a Chat | onClick={() =&gt; setShowStartDM(true)} | dmChannels.length === 0 |
| ELEMENT-173 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:280 | motion.div | {hasUnread && ( &lt;motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="unread-badge" style={{ backgroundColor… | onKeyDown={activateRow} onClick={() =&gt; handleSelect(c.id)} | each dmChannels.map / !dmChannels.length === 0 |
| ELEMENT-174 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:333 | button | "Chat Settings" | onClick={(e) =&gt; { e.stopPropagation(); setSelectedChannelForSettings(c); setShowChannelSettings(true); }} | isActive / each dmChannels.map / !dmChannels.length === 0 |
| ELEMENT-175 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:355 | UserProfilePanel | UserProfilePanel | onOpenProfile={onOpenProfile} onOpenSearch={onOpenSearch} onOpenSettings={onOpenSettings} onToggleTheme={onToggleTheme} | No explicit local guard identified |
| ELEMENT-176 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:368 | CreateChannelModal | CreateChannelModal | onClose={() =&gt; setShowCreateChannel(false)} | showCreateChannel && typeof document !== 'undefined' |
| ELEMENT-177 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:374 | StartDMModal | StartDMModal | onClose={() =&gt; setShowStartDM(false)} | showStartDM && typeof document !== 'undefined' |
| ELEMENT-178 | COMP-020 | 063 | ../client/src/components/Sidebar/Sidebar.jsx:380 | ChannelSettingsModal | ChannelSettingsModal | onClose={() =&gt; { setShowChannelSettings(false); setSelectedChannelForSettings(null); }} | showChannelSettings && selectedChannelForSettings && typeof document !== 'u… |
| ELEMENT-179 | COMP-021 | 020 | ../client/src/components/Sidebar/StartDMModal.jsx:36 | motion.div | motion.div | onClick={onClose} | No explicit local guard identified |
| ELEMENT-180 | COMP-021 | 020 | ../client/src/components/Sidebar/StartDMModal.jsx:44 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-181 | COMP-021 | 020 | ../client/src/components/Sidebar/StartDMModal.jsx:55 | button | "Close direct message modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-182 | COMP-021 | 020 | ../client/src/components/Sidebar/StartDMModal.jsx:66 | motion.div | motion.div | onClick={() =&gt; handleStartDM(u.id)} | each users.map |
| ELEMENT-183 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:46 | div | {showStatus && ( &lt;div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '14px', height: '14px', borderRadi… | onClick={onOpenProfile} | No explicit local guard identified |
| ELEMENT-184 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:113 | button | button | onClick={onOpenProfile} | No explicit local guard identified |
| ELEMENT-185 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:148 | Link | Link | href="/admin" | user.isAdmin &#124;&#124; user.role === 'admin' |
| ELEMENT-186 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:194 | button | {theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} | onClick={onToggleTheme} | No explicit local guard identified |
| ELEMENT-187 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:231 | button | "Application Settings" | onClick={() =&gt; { if (onOpenSettings) onOpenSettings(); else setShowSettingsModal(true); }} | No explicit local guard identified |
| ELEMENT-188 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:267 | button | "Log out" | onClick={logout} | No explicit local guard identified |
| ELEMENT-189 | COMP-022 | 063 | ../client/src/components/Sidebar/UserProfilePanel.jsx:302 | AppSettingsModal | AppSettingsModal | onToggleTheme={onToggleTheme} onOpenProfile={onOpenProfile} onClose={() =&gt; setShowSettingsModal(false)} | showSettingsModal && typeof document !== 'undefined' |
| ELEMENT-190 | COMP-024 | 049 | ../client/src/components/Social/SocialHub.jsx:121 | button | {live ? 'Stop camera' : 'Scan QR'} | onClick={() =&gt; setLive(!live)} | No explicit local guard identified |
| ELEMENT-191 | COMP-024 | 049 | ../client/src/components/Social/SocialHub.jsx:124 | input | input | onChange={scanFile} | No explicit local guard identified |
| ELEMENT-192 | COMP-024 | 049 | ../client/src/components/Social/SocialHub.jsx:127 | video | video | implicit or delegated | live |
| ELEMENT-193 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:282 | input | input | onChange={(e) =&gt; setDraft({ ...draft, members: e.target.checked ? [...draft.members, p.id] : draft.members.filter((x) =&gt; x !== p.id), }) } | each data.contacts.map |
| ELEMENT-194 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:303 | form | {circle ? ( &lt;&gt; &lt;input aria-label="Circle status" placeholder="Status for this circle (optional)" maxLength={180} valu… | onSubmit={(e) =&gt; { e.preventDefault(); run( () =&gt; post(circle ? 'circles' : 'communities', draft), circle ? 'Circle saved' : 'Community created', !circle, ); }} | No explicit local guard identified |
| ELEMENT-195 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:315 | input | "Name" | onChange={(e) =&gt; setDraft({ ...draft, name: e.target.value })} | required=true |
| ELEMENT-196 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:325 | input | "Circle status" | onChange={(e) =&gt; setDraft({ ...draft, status: e.target.value })} | circle |
| ELEMENT-197 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:332 | input | input | onChange={(e) =&gt; setDraft({ ...draft, temporary: e.target.checked })} | circle |
| ELEMENT-198 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:343 | input | "Community description" | onChange={(e) =&gt; setDraft({ ...draft, description: e.target.value })} | !circle |
| ELEMENT-199 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:348 | select | "Visibility" | onChange={(e) =&gt; setDraft({ ...draft, visibility: e.target.value })} | !circle |
| ELEMENT-200 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:360 | button | {circle ? 'Save circle' : 'Create & open'} | implicit or delegated | disabled={busy &#124;&#124; !draft.name.trim()} |
| ELEMENT-201 | COMP-025 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:363 | button | Cancel | onClick={() =&gt; { show(null); setDraft(blank()); }} | No explicit local guard identified |
| ELEMENT-202 | COMP-025 | 046, 051, 052, 054 | ../client/src/components/Social/SocialHub.jsx:380 | form | {kind === 'message' && ( &lt;&gt; &lt;strong&gt;Message request to {person.username}&lt;/strong&gt; &lt;textarea aria-label="I… | onSubmit={(e) =&gt; { e.preventDefault(); const fields = Object.fromEntries(new FormData(e.currentTarget)); if (kind === 'message') run(() =&gt; post('requests', { to: person.id, intro: fields.intro }), 'Request sent'); if (kind === 'block') run(async () =&gt; { await post('block/' + person.id, { block: true }, 'PUT'); await refreshChannels(); }, 'Blocked'); if (kind === 'report') run( (… | No explicit local guard identified |
| ELEMENT-203 | COMP-025 | 054 | ../client/src/components/Social/SocialHub.jsx:408 | textarea | "Introduction" | implicit or delegated | kind === 'message' / required=true |
| ELEMENT-204 | COMP-025 | 052 | ../client/src/components/Social/SocialHub.jsx:427 | select | "Reason" | implicit or delegated | kind === 'report' |
| ELEMENT-205 | COMP-025 | 052 | ../client/src/components/Social/SocialHub.jsx:442 | textarea | "Report details" | implicit or delegated | kind === 'report' |
| ELEMENT-206 | COMP-025 | 052 | ../client/src/components/Social/SocialHub.jsx:446 | button | {{ report: 'Send report', message: 'Send request', block: 'Block', delete: 'Delete' }[kind]} | implicit or delegated | disabled={busy} |
| ELEMENT-207 | COMP-025 | 052 | ../client/src/components/Social/SocialHub.jsx:449 | button | Cancel | onClick={() =&gt; show(null)} | No explicit local guard identified |
| ELEMENT-208 | COMP-025 | 042 | ../client/src/components/Social/SocialHub.jsx:465 | button | {joined ? 'Open' : 'Join'} | onClick={() =&gt; joined ? enter(c.id) : run(() =&gt; post('communities/' + c.id + '/join'), '', true) } | No explicit local guard identified |
| ELEMENT-209 | COMP-025 | 042 | ../client/src/components/Social/SocialHub.jsx:474 | button | Leave | onClick={() =&gt; run(async () =&gt; { await post('communities/' + c.id + '/leave'); await refreshChannels(); }, 'Left community') } | joined && c.owner !== user.id |
| ELEMENT-210 | COMP-025 | 042 | ../client/src/components/Social/SocialHub.jsx:485 | button | Report | onClick={() =&gt; report('channel', c.id)} | joined |
| ELEMENT-211 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:504 | button | {f} | onClick={() =&gt; { setLimit(20); filterBy(f); }} | each ['All', 'Mutual friends', 'Interests', 'Nearby'].map / aria-pressed={filter === f} |
| ELEMENT-212 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:536 | button | {p.requested ? 'Friend request pending' : 'Add friend'} | onClick={() =&gt; run(() =&gt; api.sendFriendRequest(token, p.id), 'Friend request sent')} | !p.friend && p.allowFriends / each people.slice(0, limit).map / disabled={p.requested} |
| ELEMENT-213 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:545 | button | {p.messaging === 'open' ? 'Message' : 'Request chat'} | onClick={() =&gt; message(p)} | p.messaging !== 'off' / each people.slice(0, limit).map |
| ELEMENT-214 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:549 | button | Report | onClick={() =&gt; report('user', p.id)} | each people.slice(0, limit).map |
| ELEMENT-215 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:550 | button | Block | onClick={() =&gt; block(p)} | each people.slice(0, limit).map |
| ELEMENT-216 | COMP-025 | 053 | ../client/src/components/Social/SocialHub.jsx:555 | button | Show more people ( {people.length - limit} remaining) | onClick={() =&gt; setLimit(n =&gt; n + 20)} | people.length &gt; limit |
| ELEMENT-217 | COMP-025 | 042 | ../client/src/components/Social/SocialHub.jsx:570 | button | + Create community | onClick={() =&gt; show({ kind: 'community' })} | No explicit local guard identified |
| ELEMENT-218 | COMP-025 | 044 | ../client/src/components/Social/SocialHub.jsx:583 | button | + New circle | onClick={() =&gt; show({ kind: 'circle' })} | No explicit local guard identified |
| ELEMENT-219 | COMP-025 | 044 | ../client/src/components/Social/SocialHub.jsx:599 | button | Edit | onClick={() =&gt; { setDraft(c); show({ kind: 'circle' }); }} | each data.circles.map |
| ELEMENT-220 | COMP-025 | 044 | ../client/src/components/Social/SocialHub.jsx:607 | button | Start group chat | onClick={() =&gt; { setDraft({ ...blank(), members: c.members }); show({ kind: 'community' }); }} | each data.circles.map / disabled={!c.members.length} |
| ELEMENT-221 | COMP-025 | 044 | ../client/src/components/Social/SocialHub.jsx:616 | button | Delete | onClick={() =&gt; show({ kind: 'delete', id: c.id })} | each data.circles.map |
| ELEMENT-222 | COMP-025 | 047 | ../client/src/components/Social/SocialHub.jsx:645 | button | {action} | onClick={() =&gt; run( () =&gt; post('requests/' + r.id + '/' + action), 'Request updated', action === 'accept', ) } | each (r.incoming ? ['accept', 'decline'] : ['cancel']).map / each data.requests.map |
| ELEMENT-223 | COMP-025 | 047 | ../client/src/components/Social/SocialHub.jsx:661 | button | Block | onClick={() =&gt; block(r.user)} | r.incoming / each data.requests.map |
| ELEMENT-224 | COMP-025 | 047 | ../client/src/components/Social/SocialHub.jsx:662 | button | Report | onClick={() =&gt; report('user', r.user.id)} | r.incoming / each data.requests.map |
| ELEMENT-225 | COMP-025 | 048, 049 | ../client/src/components/Social/SocialHub.jsx:679 | button | Copy ID | onClick={async () =&gt; { try { await navigator.clipboard.writeText(data.me.handle); say('Copied NexChat ID'); } catch { say('Select and copy the ID above.'); } }} | No explicit local guard identified |
| ELEMENT-226 | COMP-025 | 050 | ../client/src/components/Social/SocialHub.jsx:705 | input | input | onChange={(e) =&gt; changePrefs({ ...settings, [k]: e.target.checked })} | each Object.entries({ discoverable: 'Show me in search and suggestions', allowFriends: 'Allow friend requests', allowRequests: 'Allow messag… |
| ELEMENT-227 | COMP-025 | 050 | ../client/src/components/Social/SocialHub.jsx:719 | input | "Art, gaming, design" | onChange={(e) =&gt; changePrefs({ ...settings, interests: e.target.value })} | No explicit local guard identified |
| ELEMENT-228 | COMP-025 | 050 | ../client/src/components/Social/SocialHub.jsx:729 | input | "Leave blank to turn off nearby matching" | onChange={(e) =&gt; changePrefs({ ...settings, city: e.target.value })} | No explicit local guard identified |
| ELEMENT-229 | COMP-025 | 050 | ../client/src/components/Social/SocialHub.jsx:739 | button | Save preferences | onClick={() =&gt; run( () =&gt; post( 'preferences', { ...settings, interests: Array.isArray(settings.interests) ? settings.interests : settings.interests.split(','), }, 'PUT', ), 'Preferences saved', ) } | No explicit local guard identified |
| ELEMENT-230 | COMP-025 | 050 | ../client/src/components/Social/SocialHub.jsx:765 | button | Unblock | onClick={() =&gt; run(async () =&gt; { await post('block/' + p.id, { block: false }, 'PUT'); await refreshChannels(); }, 'Unblocked') } | each data.blocked.map |
| ELEMENT-231 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:783 | dialog | "NexChat social" | onClick={(e) =&gt; { if (e.target === e.currentTarget) go(''); }} | No explicit local guard identified |
| ELEMENT-232 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:796 | button | "Close Discover" | onClick={() =&gt; go('')} | No explicit local guard identified |
| ELEMENT-233 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:802 | button | {t} {t === 'Requests' && incoming &gt; 0 ? ' (' + incoming + ')' : ''} | onClick={() =&gt; go(t)} | each Object.entries(tabs).map / aria-pressed={t === tab} |
| ELEMENT-234 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:812 | button | Retry | onClick={load} | !data && notice |
| ELEMENT-235 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:821 | input | "Search Discover" | onChange={(e) =&gt; { setLimit(20); setQuery(e.target.value); }} | ['Discover', 'Communities'].includes(tab) / !dialog / data |
| ELEMENT-236 | COMP-025 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:829 | button | "Scan or share QR" | onClick={() =&gt; go('My ID')} | ['Discover', 'Communities'].includes(tab) / !dialog / data |
| ELEMENT-237 | COMP-026 | 041 | ../client/src/components/UI/AnnouncementBanner.jsx:182 | button | Details | onClick={() =&gt; setSelectedAnnouncement(current)} | No explicit local guard identified |
| ELEMENT-238 | COMP-026 | 041 | ../client/src/components/UI/AnnouncementBanner.jsx:203 | button | "Dismiss announcement" | onClick={() =&gt; handleDismiss(current.id)} | current.isDismissible |
| ELEMENT-239 | COMP-026 | 041 | ../client/src/components/UI/AnnouncementBanner.jsx:267 | button | button | onClick={() =&gt; setSelectedAnnouncement(null)} | selectedAnnouncement |
| ELEMENT-240 | COMP-026 | 041 | ../client/src/components/UI/AnnouncementBanner.jsx:306 | button | Close | onClick={() =&gt; setSelectedAnnouncement(null)} | selectedAnnouncement |
| ELEMENT-241 | COMP-027 | 015 | ../client/src/components/UI/AppSettingsModal.jsx:342 | button | {size} | onClick={() =&gt; updateSetting('nexchat_font_size', size, setFontSize)} | each ['compact', 'standard', 'large'].map / activeTab === 'appearance' |
| ELEMENT-242 | COMP-027 | 015 | ../client/src/components/UI/AppSettingsModal.jsx:388 | button | {fmt.label} | onClick={() =&gt; updateSetting('nexchat_clock_format', fmt.id, setClockFormat)} | each [ { id: '12h', label: '12-Hour (1:30 PM)' }, { id: '24h', label: '24-Hour (13:30)' } ].map / activeTab === 'appearance' |
| ELEMENT-243 | COMP-027 | 015 | ../client/src/components/UI/AppSettingsModal.jsx:409 | ToggleOption | "Compact Message Density" | onChange={(val) =&gt; updateSetting('nexchat_compact_mode', val, setCompactMode)} | activeTab === 'appearance' |
| ELEMENT-244 | COMP-027 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:421 | ToggleOption | "Press Enter to Send" | onChange={(val) =&gt; updateSetting('nexchat_enter_to_send', val, setEnterToSend)} | activeTab === 'messaging' |
| ELEMENT-245 | COMP-027 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:428 | ToggleOption | "Auto-Preview Media & Link Embeds" | onChange={(val) =&gt; updateSetting('nexchat_auto_preview', val, setAutoPreview)} | activeTab === 'messaging' |
| ELEMENT-246 | COMP-027 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:435 | ToggleOption | "Auto-Scroll on New Messages" | onChange={(val) =&gt; updateSetting('nexchat_auto_scroll', val, setAutoScroll)} | activeTab === 'messaging' |
| ELEMENT-247 | COMP-027 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:442 | ToggleOption | "Display Typing Indicators" | onChange={(val) =&gt; updateSetting('nexchat_show_typing', val, setShowTyping)} | activeTab === 'messaging' |
| ELEMENT-248 | COMP-027 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:449 | ToggleOption | "Rich Markdown & Emoji Formatting" | onChange={(val) =&gt; updateSetting('nexchat_markdown_enabled', val, setMarkdownEnabled)} | activeTab === 'messaging' |
| ELEMENT-249 | COMP-027 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:456 | ToggleOption | "Message Sent Audio Feedback" | onChange={(val) =&gt; updateSetting('nexchat_send_sound', val, setSendSound)} | activeTab === 'messaging' |
| ELEMENT-250 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:468 | ToggleOption | "Message Alert Chimes" | onChange={handleToggleSound} | activeTab === 'notifications' |
| ELEMENT-251 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:493 | button | Play Chime | onClick={handleTestSound} | activeTab === 'notifications' |
| ELEMENT-252 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:518 | ToggleOption | "Direct Message Sound Alerts" | onChange={(val) =&gt; updateSetting('nexchat_dm_alerts', val, setDmAlerts)} | activeTab === 'notifications' |
| ELEMENT-253 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:525 | ToggleOption | "Mention Alerts (@all / @username)" | onChange={(val) =&gt; updateSetting('nexchat_mention_alerts', val, setMentionAlerts)} | activeTab === 'notifications' |
| ELEMENT-254 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:553 | button | Enable | onClick={handleRequestNotifPermission} | browserNotifStatus !== 'granted' / activeTab === 'notifications' |
| ELEMENT-255 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:577 | ToggleOption | "Incoming Call Ringtone" | onChange={(val) =&gt; updateSetting('nexchat_call_chime', val, setCallChime)} | activeTab === 'calls' |
| ELEMENT-256 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:584 | ToggleOption | "Join Calls With Microphone Muted" | onChange={(val) =&gt; updateSetting('nexchat_auto_mute_mic', val, setAutoMuteMic)} | activeTab === 'calls' |
| ELEMENT-257 | COMP-027 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:591 | ToggleOption | "Join Video Calls With Camera Off" | onChange={(val) =&gt; updateSetting('nexchat_auto_cam_off', val, setAutoCamOff)} | activeTab === 'calls' |
| ELEMENT-258 | COMP-027 | 018 | ../client/src/components/UI/AppSettingsModal.jsx:603 | ToggleOption | "Share Online Status Dot" | onChange={(val) =&gt; updateSetting('nexchat_show_status', val, setShowOnlineStatus)} | activeTab === 'privacy' |
| ELEMENT-259 | COMP-027 | 018 | ../client/src/components/UI/AppSettingsModal.jsx:610 | ToggleOption | "Send Read Receipts" | onChange={(val) =&gt; updateSetting('nexchat_read_receipts', val, setSendReadReceipts)} | activeTab === 'privacy' |
| ELEMENT-260 | COMP-027 | 018 | ../client/src/components/UI/AppSettingsModal.jsx:617 | ToggleOption | "Allow Direct Messages" | onChange={(val) =&gt; updateSetting('nexchat_allow_dms', val, setAllowDms)} | activeTab === 'privacy' |
| ELEMENT-261 | COMP-027 | 018 | ../client/src/components/UI/AppSettingsModal.jsx:642 | button | {cacheCleared ? 'Cleared!' : 'Clear Cache'} | onClick={handleClearAppCache} | activeTab === 'privacy' |
| ELEMENT-262 | COMP-027 | 019 | ../client/src/components/UI/AppSettingsModal.jsx:717 | button | Edit Profile | onClick={() =&gt; { onClose(); onOpenProfile(); }} | onOpenProfile / activeTab === 'account' |
| ELEMENT-263 | COMP-029 | 040 | ../client/src/components/UI/ConfirmModal.jsx:9 | motion.div | motion.div | onClick={onCancel} | No explicit local guard identified |
| ELEMENT-264 | COMP-029 | 040 | ../client/src/components/UI/ConfirmModal.jsx:26 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-265 | COMP-029 | 040 | ../client/src/components/UI/ConfirmModal.jsx:48 | button | {cancelText} | onClick={onCancel} | No explicit local guard identified |
| ELEMENT-266 | COMP-029 | 040 | ../client/src/components/UI/ConfirmModal.jsx:51 | button | {confirmText} | onClick={() =&gt; { onConfirm(); onCancel(); }} | No explicit local guard identified |
| ELEMENT-267 | COMP-031 | 033 | ../client/src/components/UI/ForwardModal.jsx:22 | motion.div | motion.div | onClick={onClose} | No explicit local guard identified |
| ELEMENT-268 | COMP-031 | 033 | ../client/src/components/UI/ForwardModal.jsx:40 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-269 | COMP-031 | 033 | ../client/src/components/UI/ForwardModal.jsx:65 | button | "Close forward modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-270 | COMP-031 | 033 | ../client/src/components/UI/ForwardModal.jsx:71 | input | "Search channels or contacts" | onChange={e =&gt; setQuery(e.target.value)} | No explicit local guard identified |
| ELEMENT-271 | COMP-031 | 033 | ../client/src/components/UI/ForwardModal.jsx:113 | motion.div | {isGroup ? ( &lt;div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-active)', display… | onClick={() =&gt; onForward(c.id)} | each filteredChannels.map |
| ELEMENT-272 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:78 | motion.div | motion.div | onClick={() =&gt; setPreviewMedia(null)} | No explicit local guard identified |
| ELEMENT-273 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:98 | motion.div | {/* File Info */} | onClick={(e) =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-274 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:137 | button | "Zoom out" | onClick={() =&gt; setZoom(prev =&gt; Math.max(0.5, prev - 0.25))} | isImage |
| ELEMENT-275 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:149 | button | "Zoom in" | onClick={() =&gt; setZoom(prev =&gt; Math.min(3, prev + 0.25))} | isImage |
| ELEMENT-276 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:158 | button | "Reset zoom" | onClick={() =&gt; setZoom(1)} | isImage |
| ELEMENT-277 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:170 | button | "Download file" | onClick={handleDownload} | disabled={isDownloading} |
| ELEMENT-278 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:181 | a | "Open file in new tab" | onClick={(e) =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-279 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:194 | button | "Close media preview" | onClick={() =&gt; setPreviewMedia(null)} | No explicit local guard identified |
| ELEMENT-280 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:206 | div | {isImage ? ( &lt;motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opac… | onClick={(e) =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-281 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:256 | video | {fileName &#124;&#124; 'Video preview'} | controls=true | isVideo / !isImage |
| ELEMENT-282 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:297 | audio | audio | controls=true | isAudio / !isVideo / !isImage |
| ELEMENT-283 | COMP-032 | 035 | ../client/src/components/UI/MediaPreviewModal.jsx:333 | button | {isDownloading ? 'Downloading...' : 'Download Document'} | onClick={handleDownload} | !isDocument / !isAudio / !isVideo / !isImage / disabled={isDownloading} |
| ELEMENT-284 | COMP-033 | 037 | ../client/src/components/UI/NotificationDrawer.jsx:42 | button | "Clear all notifications" | onClick={clearNotifications} | notifications.length &gt; 0 |
| ELEMENT-285 | COMP-033 | 037 | ../client/src/components/UI/NotificationDrawer.jsx:43 | button | "Close notifications drawer" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-286 | COMP-033 | 037 | ../client/src/components/UI/NotificationDrawer.jsx:55 | motion.div | motion.div | onClick={() =&gt; handleNotificationClick(n.channelId)} | each notifications.map / !notifications.length === 0 |
| ELEMENT-287 | COMP-034 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:46 | motion.div | motion.div | onClick={onClose} | No explicit local guard identified |
| ELEMENT-288 | COMP-034 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:54 | motion.div | motion.div | onClick={e =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-289 | COMP-034 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:65 | input | "Search all messages" | onChange={e =&gt; setQuery(e.target.value)} | No explicit local guard identified |
| ELEMENT-290 | COMP-034 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:81 | button | "Close search modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-291 | COMP-034 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:95 | motion.div | motion.div | onClick={() =&gt; handleSelect(msg.channelId)} | each results.map |
| ELEMENT-292 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:106 | button | "Back to chats" | onClick={back} | No explicit local guard identified |
| ELEMENT-293 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:115 | button | "Conversation options" | onClick={()=&gt;setExpanded(!expanded)} | aria-expanded={expanded} |
| ELEMENT-294 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:118 | div | div | onClick={()=&gt;setExpanded(false)} | expanded |
| ELEMENT-295 | COMP-042 | 023, 024 | mobile-web/Conversation.jsx:119 | div | {children} | onClick={e=&gt;{ if(e.target instanceof Element && e.target.closest('button'))setExpanded(false); }} | expanded |
| ELEMENT-296 | COMP-043 | 009 | mobile-web/Discover.jsx:121 | button | Try again | onClick={restart} | people / !active |
| ELEMENT-297 | COMP-043 | 009 | mobile-web/Discover.jsx:122 | button | Back to home | onClick={()=&gt;go('home')} | !active |
| ELEMENT-298 | COMP-043 | 009 | mobile-web/Discover.jsx:125 | motion.article | {person.avatar && &lt;img draggable={false} src={person.avatar} alt="" onError={e=&gt;{e.currentTarget.hidden=true;}}/&gt;} {!… | onPointerDown={start} onPointerMove={drag} onPointerUp={release} onPointerCancel={release} onKeyDown={e=&gt;{ if(i&#124;&#124;e.repeat&#124;&#124;options&#124;&#124;e.target!==e.currentTarget)return; if(e.key==='ArrowLeft')move(-1); if(e.key==='ArrowRight')move(1); }} | each people.slice(0,3).map / !!active |
| ELEMENT-299 | COMP-043 | 009 | mobile-web/Discover.jsx:149 | button | "Profile safety" | onClick={()=&gt;setOptions(!options)} | !i / each people.slice(0,3).map / !!active / disabled={busy} aria-expanded={options} |
| ELEMENT-300 | COMP-043 | 009 | mobile-web/Discover.jsx:151 | button | {action} | onClick={()=&gt;{ setOptions(false); const detail=action==='Block'?{block:person}:{reportUser:person.id}; window.dispatchEvent(new CustomEvent('open-social',{detail:{tab:'Discover',...detail}})); }} | each ['Report','Block'].map / options / !i / each people.slice(0,3).map / !!active |
| ELEMENT-301 | COMP-043 | 009 | mobile-web/Discover.jsx:157 | button | Next profile | onClick={()=&gt;move(-1)} | !i / each people.slice(0,3).map / !!active / disabled={busy} |
| ELEMENT-302 | COMP-043 | 009 | mobile-web/Discover.jsx:161 | input | "Introduction" | onChange={e=&gt;setIntro(e.target.value)} | request / !!active / disabled={busy} |
| ELEMENT-303 | COMP-043 | 009 | mobile-web/Discover.jsx:163 | button | {active.friend?'Friends':active.requested?'Pending':'Add Friend'} | onClick={()=&gt;move(1)} | !!active / disabled={!addable&#124;&#124;busy} |
| ELEMENT-304 | COMP-043 | 009 | mobile-web/Discover.jsx:164 | button | {active.messaging==='off'?'Chat unavailable':active.messaging==='open'?'Message':'Request chat'} | onClick={chat} | !!active / disabled={busy&#124;&#124;active.messaging==='off'&#124;&#124;(request&&!intro.trim())} |
| ELEMENT-305 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:106 | button | "Toggle navigation sidebar" | onClick={() =&gt; setOpen(!open)} | !bottom / aria-expanded={open} |
| ELEMENT-306 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:110 | div | div | onClick={() =&gt; setOpen(false)} | open && !bottom |
| ELEMENT-307 | COMP-045 | 004, 005, 007, 010 | mobile-web/Dock.jsx:112 | button | {'Open '+label} | onClick={() =&gt; activate(label)} | each items.map |
| ELEMENT-308 | COMP-048 | 004, 005 | mobile-web/Dock.jsx:186 | button | Discover | onClick={()=&gt;go('discover')} | No explicit local guard identified |
| ELEMENT-309 | COMP-048 | 004, 005 | mobile-web/Dock.jsx:193 | button | "Your Profile" | onClick={()=&gt;go('profile')} | page!=='profile' / !chat |
| ELEMENT-310 | COMP-049 | 005, 006 | mobile-web/Dock.jsx:242 | button | {'Filter by '+label} | onClick={()=&gt;{ onSelect(label); setExpanded(false); if(moreFilters.includes(label))trigger.current?.focus({preventScroll:true}); }} | aria-pressed={filter===label} |
| ELEMENT-311 | COMP-049 | 005, 006 | mobile-web/Dock.jsx:250 | button | "More message filters" | onClick={()=&gt;setExpanded(!expanded)} | aria-expanded={expanded} |
| ELEMENT-312 | COMP-050 | 005 | mobile-web/Dock.jsx:282 | button | "Search conversations" | onClick={()=&gt;setQuery(query===null?'':null)} | No explicit local guard identified |
| ELEMENT-313 | COMP-050 | 005 | mobile-web/Dock.jsx:283 | button | "Open settings" | onClick={more} | No explicit local guard identified |
| ELEMENT-314 | COMP-050 | 005 | mobile-web/Dock.jsx:285 | input | "Find conversations" | onChange={e=&gt;setQuery(e.target.value)} | query!==null |
| ELEMENT-315 | COMP-050 | 005 | mobile-web/Dock.jsx:288 | button | button | onClick={()=&gt;go('discover')} | query===null |
| ELEMENT-316 | COMP-050 | 005 | mobile-web/Dock.jsx:296 | button | button | onClick={()=&gt;setActiveChannelId(c.id)} | each rows.filter(r=&gt;!r.c.isGroup).map / query===null |
| ELEMENT-317 | COMP-050 | 005 | mobile-web/Dock.jsx:301 | InboxFilters | InboxFilters | onSelect={setFilter} | No explicit local guard identified |
| ELEMENT-318 | COMP-050 | 005 | mobile-web/Dock.jsx:303 | button | button | onClick={()=&gt;openSocial('Requests')} | each requests.map |
| ELEMENT-319 | COMP-050 | 005 | mobile-web/Dock.jsx:306 | button | {!!unreadCounts[c.id] && &lt;strong&gt;{unreadCounts[c.id]}&lt;/strong&gt;} | onClick={()=&gt;setActiveChannelId(c.id)} | each visible.map |
| ELEMENT-320 | COMP-050 | 005 | mobile-web/Dock.jsx:310 | button | button | onClick={()=&gt;openSocial('Circles')} | each updates.map |
| ELEMENT-321 | COMP-051 | 008 | mobile-web/Dock.jsx:332 | form | {error && &lt;p role="alert"&gt;{error}&lt;/p&gt;} | onSubmit={e=&gt;{ e.preventDefault(); if(!busy) run(async()=&gt;{ await updateProfile({...draft,displayName:draft.displayName.trim()}); socket?.emit('update-status',{status:draft.status,statusText:draft.statusText}); done(); }); }} | No explicit local guard identified |
| ELEMENT-322 | COMP-051 | 008 | mobile-web/Dock.jsx:343 | input | "Upload profile photo" | onChange={e=&gt;{ const file=e.target.files?.[0]; if(file) run(async()=&gt;{ const {url}=await api.uploadFile(token,file); setDraft(old=&gt;({...old,avatar:url})); }); }} | disabled={busy} |
| ELEMENT-323 | COMP-051 | 008 | mobile-web/Dock.jsx:351 | input | input | implicit or delegated | required=true |
| ELEMENT-324 | COMP-051 | 008 | mobile-web/Dock.jsx:352 | input | input | implicit or delegated | No explicit local guard identified |
| ELEMENT-325 | COMP-051 | 008 | mobile-web/Dock.jsx:353 | select | select | implicit or delegated | No explicit local guard identified |
| ELEMENT-326 | COMP-051 | 008 | mobile-web/Dock.jsx:359 | button | {busy?'Saving…':'Continue'} | implicit or delegated | disabled={busy&#124;&#124;!draft.displayName.trim()} |
| ELEMENT-327 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:418 | button | {t} | onClick={()=&gt;{setTab(t);setQuery('');}} | each ['All Friends','Requests','Add Friends'].map / aria-pressed={tab===t} |
| ELEMENT-328 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:419 | input | "Search people" | onChange={e=&gt;setQuery(e.target.value)} | tab==='Add Friends' |
| ELEMENT-329 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:427 | button | Accept | onClick={()=&gt;run(()=&gt;api.acceptFriendRequest(token,id))} | incoming / tab==='Requests' / disabled={busy} |
| ELEMENT-330 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:428 | button | Decline | onClick={()=&gt;run(()=&gt;api.declineFriendRequest(token,id))} | incoming / tab==='Requests' / disabled={busy} |
| ELEMENT-331 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:430 | button | Add Friend | onClick={()=&gt;run(()=&gt;api.sendFriendRequest(token,id))} | tab==='Add Friends' / !tab==='Requests' / disabled={busy} |
| ELEMENT-332 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:434 | button | Chat | onClick={()=&gt;startChat(id)} | !user.canChat===false &#124;&#124; unavailable===id / !tab==='Add Friends' / !tab==='Requests' / disabled={busy} |
| ELEMENT-333 | COMP-052 | 010, 011, 012 | mobile-web/Dock.jsx:435 | button | Remove | onClick={()=&gt;{if(confirm('Remove '+nameOf(user)+' from friends?'))run(()=&gt;api.removeFriend(token,id));}} | !tab==='Add Friends' / !tab==='Requests' / disabled={busy} |
| ELEMENT-334 | COMP-053 | 032 | mobile-web/MessageActions.jsx:51 | dialog | "Message actions" | onTouchStart={e=&gt;e.stopPropagation()} onPointerDown={e=&gt;e.stopPropagation()} onClick={e=&gt;{e.stopPropagation();if(e.target===e.currentTarget)close();}} | No explicit local guard identified |
| ELEMENT-335 | COMP-053 | 032 | mobile-web/MessageActions.jsx:57 | button | "Back to reactions" | onClick={()=&gt;setPicking(false)} | picking |
| ELEMENT-336 | COMP-053 | 032 | mobile-web/MessageActions.jsx:62 | button | "Close message actions" | onClick={close} | No explicit local guard identified |
| ELEMENT-337 | COMP-053 | 032 | mobile-web/MessageActions.jsx:69 | button | {'React with '+label} | onClick={()=&gt;onReact(emoji)} | each quick.map / !picking / aria-pressed={!!message.reactions?.[emoji]?.includes(user.id)} |
| ELEMENT-338 | COMP-053 | 032 | mobile-web/MessageActions.jsx:72 | button | "Add reaction" | onClick={()=&gt;setPicking(true)} | !picking |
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
| ELEMENT-357 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:82 | TextInput | {{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} | onChangeText={setValue} | panel |
| ELEMENT-358 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:86 | Button | "Save" | onPress={submit} | panel !== 'search' / panel / disabled={busy &#124;&#124; !value.trim()} |
| ELEMENT-359 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:87 | Button | "Close" | onPress={() =&gt; open(null)} | panel |
| ELEMENT-360 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:93 | Sidebar | Sidebar | onOpenProfile={account} onOpenSettings={account} onSelectChannel={() =&gt; open(null)} | !id |
| ELEMENT-361 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:96 | Button | "Back to conversations" | onPress={back} | id === 'friends' / !!id |
| ELEMENT-362 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:97 | FriendsView | FriendsView | onMessage={enter} | id === 'friends' / !!id |
| ELEMENT-363 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:101 | ChatHeader | ChatHeader | onToggleSidebar={back} onOpenSearch={() =&gt; open('search')} onToggleMembers={members} | channels.some(channel =&gt; channel.id === id) / !id === 'friends' / !!id |
| ELEMENT-364 | COMP-063 | 057, 058, 059, 060 | src/app/chat.jsx:105 | Button | "Back to conversations" | onPress={back} | !channels.some(channel =&gt; channel.id === id) / !id === 'friends' / !!id |
| ELEMENT-365 | COMP-065 | 056 | src/app/login.jsx:51 | TextInput | "Username" | onChangeText={setUsername} | editable={!loading} |
| ELEMENT-366 | COMP-065 | 056 | src/app/login.jsx:57 | TextInput | "Email address" | onChangeText={setEmail} | signUp / editable={!loading} |
| ELEMENT-367 | COMP-065 | 056 | src/app/login.jsx:64 | TextInput | "Password" | onChangeText={setPassword} onSubmitEditing={submit} | editable={!loading} |
| ELEMENT-368 | COMP-065 | 056 | src/app/login.jsx:70 | TouchableOpacity | TouchableOpacity | onPress={submit} | disabled={loading} |
| ELEMENT-369 | COMP-065 | 056 | src/app/login.jsx:75 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { setPassword(''); setSignUp(!signUp); }} | disabled={loading} |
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
| ELEMENT-415 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:120 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; onMessage(item.id)} | No explicit local guard identified |
| ELEMENT-416 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:131 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleRemoveFriend(item.id)} | No explicit local guard identified |
| ELEMENT-417 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:143 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setActiveTab('all')} | No explicit local guard identified |
| ELEMENT-418 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:146 | TouchableOpacity | {requests.incoming.length &gt; 0 && ( &lt;View style={[styles.badge]}&gt; &lt;Text style={[styles.badgeText]}&gt;{requests.inc… | onPress={() =&gt; setActiveTab('requests')} | No explicit local guard identified |
| ELEMENT-419 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:154 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setActiveTab('add')} | No explicit local guard identified |
| ELEMENT-420 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:168 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; setActiveTab('add')} | friends.length === 0 / activeTab === 'all' |
| ELEMENT-421 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:184 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleAcceptRequest(r.id)} | each requests.incoming.map / requests.incoming.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-422 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:194 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); handleAcceptRequest(r.id); }} | each requests.incoming.map / requests.incoming.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-423 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:197 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); handleDeclineRequest(r.id); }} | each requests.incoming.map / requests.incoming.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-424 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:210 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleDeclineRequest(r.id)} | each requests.outgoing.map / requests.outgoing.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-425 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:219 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); handleDeclineRequest(r.id); }} | each requests.outgoing.map / requests.outgoing.length &gt; 0 / activeTab === 'requests' |
| ELEMENT-426 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:242 | TextInput | "Search by username…" | onChangeText={setSearchQuery} | activeTab === 'add' |
| ELEMENT-427 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:254 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleSendRequest(u.id)} | each searchResults.map / !loading && searchResults.length &gt; 0 / activeTab === 'add' |
| ELEMENT-428 | COMP-074 | 060 | src/components/Friends/FriendsView.jsx:263 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); handleSendRequest(u.id); }} | each searchResults.map / !loading && searchResults.length &gt; 0 / activeTab === 'add' |
| ELEMENT-429 | COMP-075 | 001 | src/components/MobileClient.jsx:71 | WebView | WebView | onMessage={receive} onOpenWindow={handleNewWindow} | No explicit local guard identified |
| ELEMENT-430 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:51 | TouchableOpacity | {hasUnread && ( &lt;View style={[styles.unreadBadge]}&gt; &lt;Text style={[styles.unreadText]}&gt;{unreadCounts[item.id]}&lt;/… | onPress={() =&gt; handleSelect(item.id)} | No explicit local guard identified |
| ELEMENT-431 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:64 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); onOpenSettings(); }} | isActive |
| ELEMENT-432 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:77 | TouchableOpacity | {hasUnread && ( &lt;View style={[styles.unreadBadge]}&gt; &lt;Text style={[styles.unreadText]}&gt;{unreadCounts[item.id]}&lt;/… | onPress={() =&gt; handleSelect(item.id)} | No explicit local guard identified |
| ELEMENT-433 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:93 | TouchableOpacity | TouchableOpacity | onPress={(e) =&gt; { e.stopPropagation(); onOpenSettings(); }} | isActive |
| ELEMENT-434 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:110 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleSelect('friends')} | No explicit local guard identified |
| ELEMENT-435 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:116 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; onCreate()} | No explicit local guard identified |
| ELEMENT-436 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:123 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; onCreate()} | groupChannels.length === 0 |
| ELEMENT-437 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:135 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleSelect('friends')} | No explicit local guard identified |
| ELEMENT-438 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:142 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; handleSelect('friends')} | dmChannels.length === 0 |
| ELEMENT-439 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:153 | TouchableOpacity | TouchableOpacity | onPress={onOpenProfile} | No explicit local guard identified |
| ELEMENT-440 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:162 | TouchableOpacity | TouchableOpacity | onPress={onOpenSettings} | No explicit local guard identified |
| ELEMENT-441 | COMP-077 | 057 | src/components/Sidebar/Sidebar.jsx:167 | TouchableOpacity | TouchableOpacity | onPress={logout} | No explicit local guard identified |
| ELEMENT-442 | COMP-078 | 059 | src/components/UI/ConfirmModal.jsx:10 | Modal | Modal | onRequestClose={onCancel} | No explicit local guard identified |
| ELEMENT-443 | COMP-078 | 059 | src/components/UI/ConfirmModal.jsx:17 | SafeAreaView | SafeAreaView | onClick={onCancel} | No explicit local guard identified |
| ELEMENT-444 | COMP-078 | 059 | src/components/UI/ConfirmModal.jsx:18 | View | View | onClick={(e) =&gt; e.stopPropagation()} | No explicit local guard identified |
| ELEMENT-445 | COMP-078 | 059 | src/components/UI/ConfirmModal.jsx:22 | TouchableOpacity | TouchableOpacity | onPress={onCancel} | No explicit local guard identified |
| ELEMENT-446 | COMP-078 | 059 | src/components/UI/ConfirmModal.jsx:25 | TouchableOpacity | TouchableOpacity | onPress={() =&gt; { onConfirm(); onCancel(); }} | No explicit local guard identified |
| ELEMENT-447 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | All | Filter inbox rows. Last three reached through chevron. | Shared template expansion |
| ELEMENT-448 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | Direct Messages | Filter inbox rows. Last three reached through chevron. | Shared template expansion |
| ELEMENT-449 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | Channels | Filter inbox rows. Last three reached through chevron. | Shared template expansion |
| ELEMENT-450 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | Communities | Filter inbox rows. Last three reached through chevron. | Shared template expansion |
| ELEMENT-451 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | Circles | Filter inbox rows. Last three reached through chevron. | Shared template expansion |
| ELEMENT-452 | COMP-083 | 006 | mobile-web/Dock.jsx:211 | option | Requests | Filter inbox rows. Last three reached through chevron. | Shared template expansion |
| ELEMENT-453 | COMP-083 | 007 | mobile-web/Dock.jsx:14 | option | Messages | activate → workspace or social panel | Shared template expansion |
| ELEMENT-454 | COMP-083 | 007 | mobile-web/Dock.jsx:14 | option | Friends | activate → workspace or social panel | Shared template expansion |
| ELEMENT-455 | COMP-083 | 007 | mobile-web/Dock.jsx:14 | option | Communities | activate → workspace or social panel | Shared template expansion |
| ELEMENT-456 | COMP-083 | 007 | mobile-web/Dock.jsx:14 | option | Circles | activate → workspace or social panel | Shared template expansion |
| ELEMENT-457 | COMP-083 | 007 | mobile-web/Dock.jsx:14 | option | Requests | activate → workspace or social panel | Shared template expansion |
| ELEMENT-458 | COMP-084 | 013 | mobile-web/Settings.jsx:10 | option | Appearance | select → category body | Shared template expansion |
| ELEMENT-459 | COMP-084 | 013 | mobile-web/Settings.jsx:10 | option | Chat & Messaging | select → category body | Shared template expansion |
| ELEMENT-460 | COMP-084 | 013 | mobile-web/Settings.jsx:10 | option | Notifications & Sound | select → category body | Shared template expansion |
| ELEMENT-461 | COMP-084 | 013 | mobile-web/Settings.jsx:10 | option | Privacy & Security | select → category body | Shared template expansion |
| ELEMENT-462 | COMP-084 | 013 | mobile-web/Settings.jsx:10 | option | Account & System | select → category body | Shared template expansion |
| ELEMENT-463 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Document | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-464 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Photos & videos | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-465 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Camera | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-466 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Audio | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-467 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Contact | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-468 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Poll | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-469 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | New sticker | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-470 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Emoji | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-471 | COMP-085 | 025 | mobile-web/build.cjs:211 | option | Voice message | Select attachment handler in MessageInput:358–390 | Shared template expansion |
| ELEMENT-472 | COMP-085 | 024 | mobile-web/build.cjs:233 | option | Notifications | Open drawer or start call | Header menu |
| ELEMENT-473 | COMP-085 | 024 | mobile-web/build.cjs:233 | option | Voice call | Open drawer or start call | Direct channel only |
| ELEMENT-474 | COMP-085 | 024 | mobile-web/build.cjs:233 | option | Video call | Open drawer or start call | Direct channel only |
| ELEMENT-475 | COMP-086 | 047 | ../client/src/components/Social/SocialHub.jsx:645 | option | accept | post requests/:id/:action | Incoming |
| ELEMENT-476 | COMP-086 | 047 | ../client/src/components/Social/SocialHub.jsx:645 | option | decline | post requests/:id/:action | Incoming |
| ELEMENT-477 | COMP-086 | 047 | ../client/src/components/Social/SocialHub.jsx:645 | option | cancel | post requests/:id/:action | Outgoing |
| ELEMENT-478 | COMP-083 | 010 | mobile-web/Dock.jsx:415 | option | All Friends | setTab and clear query | Shared template expansion |
| ELEMENT-479 | COMP-083 | 010 | mobile-web/Dock.jsx:415 | option | Requests | setTab and clear query | Shared template expansion |
| ELEMENT-480 | COMP-083 | 010 | mobile-web/Dock.jsx:415 | option | Add Friends | setTab and clear query | Shared template expansion |

## Inputs

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard |
| --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-001 | ELEMENT-011 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:197 | "Username" | type="text" placeholder="Username" value={username} required=true | onChange={e =&gt; setUsername(e.target.value)} | required=true |
| INPUT-002 | ELEMENT-012 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:226 | "user@example.com" | type="email" placeholder="user@example.com" value={email} required={!isLogin} | onChange={e =&gt; setEmail(e.target.value)} | !isLogin / required={!isLogin} |
| INPUT-003 | ELEMENT-013 | 002, 003, 070 | ../client/src/components/Auth/AuthModal.jsx:255 | "••••••••••••" | type="password" placeholder="••••••••••••" value={password} required=true | onChange={e =&gt; setPassword(e.target.value)} | required=true |
| INPUT-004 | ELEMENT-024 | 061 | ../client/src/components/Auth/ProfileModal.jsx:257 | input | type="file" accept="image/*" | onChange={onFileChange} | No explicit local guard identified |
| INPUT-005 | ELEMENT-025 | 061 | ../client/src/components/Auth/ProfileModal.jsx:267 | "What's on your mind?" | type="text" placeholder="What's on your mind?" value={statusText} | onChange={e =&gt; setStatusText(e.target.value)} | No explicit local guard identified |
| INPUT-006 | ELEMENT-050 | 029 | ../client/src/components/Chat/ContactModal.jsx:42 | "Search users..." | type="text" placeholder="Search users..." value={contactSearch} | onChange={e =&gt; setContactSearch(e.target.value)} | No explicit local guard identified |
| INPUT-007 | ELEMENT-052 | 029 | ../client/src/components/Chat/ContactModal.jsx:84 | "Full Name" | type="text" placeholder="Full Name" value={customContactName} | onChange={e =&gt; setCustomContactName(e.target.value)} | No explicit local guard identified |
| INPUT-008 | ELEMENT-053 | 029 | ../client/src/components/Chat/ContactModal.jsx:91 | "Phone Number / Email" | type="text" placeholder="Phone Number / Email" value={customContactPhone} | onChange={e =&gt; setCustomContactPhone(e.target.value)} | No explicit local guard identified |
| INPUT-009 | ELEMENT-056 | 036 | ../client/src/components/Chat/MemberDrawer.jsx:112 | {nonMembers.map(u =&gt; ( &lt;option key={u.id} value={u.id} style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-ma… | value={selectedUserId} | onChange={e =&gt; setSelectedUserId(e.target.value)} | isAdmin |
| INPUT-010 | ELEMENT-067 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:470 | input | type="file" multiple=true | onChange={handleFileChange} | No explicit local guard identified |
| INPUT-011 | ELEMENT-068 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:478 | {isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} | placeholder={isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} value={content} | onChange={handleTyping} onKeyDown={(e) =&gt; { const enterToSend = typeof window !== 'undefined' ? localStorage.getItem('nexchat_enter_to_send') !== 'false' : true; if (enterToSend) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); } } else { if (e.key === 'Enter' && (e.ctrlKey &#124;&#124; e.metaKey)) { e.preventDefault(); handleSend(e); } } }} | disabled={isUploading &#124;&#124; isRecording} |
| INPUT-012 | ELEMENT-113 | 030 | ../client/src/components/Chat/PollModal.jsx:49 | "Poll question" | type="text" placeholder="Ask a question..." value={pollQuestion} | onChange={e =&gt; setPollQuestion(e.target.value)} | No explicit local guard identified |
| INPUT-013 | ELEMENT-114 | 030 | ../client/src/components/Chat/PollModal.jsx:66 | {`Option ${i + 1}`} | type="text" placeholder={`Option ${i + 1}`} value={opt} | onChange={e =&gt; { const next = [...pollOptions]; next[i] = e.target.value; setPollOptions(next); }} | each pollOptions.map |
| INPUT-014 | ELEMENT-117 | 030 | ../client/src/components/Chat/PollModal.jsx:98 | "allowMultiple" | type="checkbox" checked={allowMultiple} | onChange={e =&gt; setAllowMultiple(e.target.checked)} | No explicit local guard identified |
| INPUT-015 | ELEMENT-138 | 062 | ../client/src/components/Friends/FriendsView.jsx:294 | "Search by username" | type="text" placeholder="Search by username..." value={searchQuery} | onChange={e =&gt; setSearchQuery(e.target.value)} | activeTab === 'add' |
| INPUT-016 | ELEMENT-147 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:436 | input | type="text" value={channelName} | onChange={(e) =&gt; setChannelName(e.target.value)} | activeTab === 'general' / !!isGroup / !error / !loading / disabled={!isAdmin} |
| INPUT-017 | ELEMENT-148 | 022 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:458 | "Add channel topic or description..." | placeholder="Add channel topic or description..." value={channelDesc} | onChange={(e) =&gt; setChannelDesc(e.target.value)} | activeTab === 'general' / !!isGroup / !error / !loading / disabled={!isAdmin} |
| INPUT-018 | ELEMENT-151 | 022, 067 | ../client/src/components/Sidebar/ChannelSettingsModal.jsx:553 | {availableUsers.map(u =&gt; ( &lt;option key={u.id} value={u.id}&gt;@{u.username}&lt;/option&gt; ))} | value={selectedAddUserId} | onChange={(e) =&gt; setSelectedAddUserId(e.target.value)} | isAdmin && availableUsers.length &gt; 0 / !activeTab === 'general' / !!isGroup / !error / !loading |
| INPUT-019 | ELEMENT-159 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:83 | "e.g. engineering" | type="text" placeholder="e.g. engineering" value={name} required=true | onChange={e =&gt; setName(e.target.value)} | required=true |
| INPUT-020 | ELEMENT-160 | 021 | ../client/src/components/Sidebar/CreateChannelModal.jsx:96 | "What's this channel about?" | type="text" placeholder="What's this channel about?" value={description} | onChange={e =&gt; setDescription(e.target.value)} | No explicit local guard identified |
| INPUT-021 | ELEMENT-191 | 049 | ../client/src/components/Social/SocialHub.jsx:124 | input | type="file" accept="image/*" | onChange={scanFile} | No explicit local guard identified |
| INPUT-022 | ELEMENT-193 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:282 | input | type="checkbox" checked={draft.members.includes(p.id)} | onChange={(e) =&gt; setDraft({ ...draft, members: e.target.checked ? [...draft.members, p.id] : draft.members.filter((x) =&gt; x !== p.id), }) } | each data.contacts.map |
| INPUT-023 | ELEMENT-195 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:315 | "Name" | placeholder={circle ? 'Close friends' : 'Photography club'} value={draft.name} required=true maxLength={40} | onChange={(e) =&gt; setDraft({ ...draft, name: e.target.value })} | required=true |
| INPUT-024 | ELEMENT-196 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:325 | "Circle status" | placeholder="Status for this circle (optional)" value={draft.status} maxLength={180} | onChange={(e) =&gt; setDraft({ ...draft, status: e.target.value })} | circle |
| INPUT-025 | ELEMENT-197 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:332 | input | type="checkbox" checked={Boolean(draft.temporary)} | onChange={(e) =&gt; setDraft({ ...draft, temporary: e.target.checked })} | circle |
| INPUT-026 | ELEMENT-198 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:343 | "Community description" | placeholder="What is this community about?" value={draft.description} | onChange={(e) =&gt; setDraft({ ...draft, description: e.target.value })} | !circle |
| INPUT-027 | ELEMENT-199 | 043, 045 | ../client/src/components/Social/SocialHub.jsx:348 | "Visibility" | value={draft.visibility} | onChange={(e) =&gt; setDraft({ ...draft, visibility: e.target.value })} | !circle |
| INPUT-028 | ELEMENT-203 | 054 | ../client/src/components/Social/SocialHub.jsx:408 | "Introduction" | name="intro" placeholder="Introduce yourself…" required=true maxLength={400} | implicit or delegated | kind === 'message' / required=true |
| INPUT-029 | ELEMENT-204 | 052 | ../client/src/components/Social/SocialHub.jsx:427 | "Reason" | name="category" | implicit or delegated | kind === 'report' |
| INPUT-030 | ELEMENT-205 | 052 | ../client/src/components/Social/SocialHub.jsx:442 | "Report details" | name="description" placeholder="What happened?" maxLength={1000} | implicit or delegated | kind === 'report' |
| INPUT-031 | ELEMENT-226 | 050 | ../client/src/components/Social/SocialHub.jsx:705 | input | type="checkbox" checked={settings[k]} | onChange={(e) =&gt; changePrefs({ ...settings, [k]: e.target.checked })} | each Object.entries({ discoverable: 'Show me in search and suggestions', allowFriends: 'Allow friend requests', allowRequests: 'Allow messag… |
| INPUT-032 | ELEMENT-227 | 050 | ../client/src/components/Social/SocialHub.jsx:719 | "Art, gaming, design" | placeholder="Art, gaming, design" value={ Array.isArray(settings.interests) ? settings.interests.join(', ') : settings.interests } | onChange={(e) =&gt; changePrefs({ ...settings, interests: e.target.value })} | No explicit local guard identified |
| INPUT-033 | ELEMENT-228 | 050 | ../client/src/components/Social/SocialHub.jsx:729 | "Leave blank to turn off nearby matching" | placeholder="Leave blank to turn off nearby matching" value={settings.city} | onChange={(e) =&gt; changePrefs({ ...settings, city: e.target.value })} | No explicit local guard identified |
| INPUT-034 | ELEMENT-235 | 042, 043, 044, 045, 046, 047, 048, 050, 051, 052, 053, 054, 066 | ../client/src/components/Social/SocialHub.jsx:821 | "Search Discover" | placeholder={ tab === 'Discover' ? 'Username, NexChat ID or community' : 'Find a public community' } value={query} | onChange={(e) =&gt; { setLimit(20); setQuery(e.target.value); }} | ['Discover', 'Communities'].includes(tab) / !dialog / data |
| INPUT-035 | ELEMENT-270 | 033 | ../client/src/components/UI/ForwardModal.jsx:71 | "Search channels or contacts" | type="text" placeholder="Search channels or contacts..." value={query} | onChange={e =&gt; setQuery(e.target.value)} | No explicit local guard identified |
| INPUT-036 | ELEMENT-289 | 038, 069 | ../client/src/components/UI/SearchModal.jsx:65 | "Search all messages" | type="text" placeholder="Search all messages..." value={query} | onChange={e =&gt; setQuery(e.target.value)} | No explicit local guard identified |
| INPUT-037 | ELEMENT-302 | 009 | mobile-web/Discover.jsx:161 | "Introduction" | placeholder="Introduce yourself" value={intro} maxLength={400} | onChange={e=&gt;setIntro(e.target.value)} | request / !!active / disabled={busy} |
| INPUT-038 | ELEMENT-314 | 005 | mobile-web/Dock.jsx:285 | "Find conversations" | placeholder="Search chats" value={query} autoFocus=true | onChange={e=&gt;setQuery(e.target.value)} | query!==null |
| INPUT-039 | ELEMENT-322 | 008 | mobile-web/Dock.jsx:343 | "Upload profile photo" | type="file" accept="image/*" | onChange={e=&gt;{ const file=e.target.files?.[0]; if(file) run(async()=&gt;{ const {url}=await api.uploadFile(token,file); setDraft(old=&gt;({...old,avatar:url})); }); }} | disabled={busy} |
| INPUT-040 | ELEMENT-323 | 008 | mobile-web/Dock.jsx:351 | input | required=true maxLength={60} | implicit or delegated | required=true |
| INPUT-041 | ELEMENT-324 | 008 | mobile-web/Dock.jsx:352 | input | maxLength={160} | implicit or delegated | No explicit local guard identified |
| INPUT-042 | ELEMENT-325 | 008 | mobile-web/Dock.jsx:353 | select | implicit | implicit or delegated | No explicit local guard identified |
| INPUT-043 | ELEMENT-328 | 010, 011, 012 | mobile-web/Dock.jsx:419 | "Search people" | placeholder="Search by username" value={query} | onChange={e=&gt;setQuery(e.target.value)} | tab==='Add Friends' |
| INPUT-044 | ELEMENT-357 | 057, 058, 059, 060 | src/app/chat.jsx:82 | {{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} | placeholder={{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} value={value} autoFocus=true | onChangeText={setValue} | panel |
| INPUT-045 | ELEMENT-365 | 056 | src/app/login.jsx:51 | "Username" | placeholder="Username" value={username} autoCapitalize="none" | onChangeText={setUsername} | editable={!loading} |
| INPUT-046 | ELEMENT-366 | 056 | src/app/login.jsx:57 | "Email address" | placeholder="Email address" value={email} autoComplete="email" keyboardType="email-address" autoCapitalize="none" | onChangeText={setEmail} | signUp / editable={!loading} |
| INPUT-047 | ELEMENT-367 | 056 | src/app/login.jsx:64 | "Password" | placeholder="Password" value={password} autoComplete={signUp ? 'new-password' : 'current-password'} secureTextEntry=true | onChangeText={setPassword} onSubmitEditing={submit} | editable={!loading} |
| INPUT-048 | ELEMENT-385 | 059 | src/components/Chat/MessageInput.jsx:233 | {isUploading ? 'Uploading…' : isRecording ? 'Recording voice note…' : 'Type a message…'} | placeholder={isUploading ? 'Uploading…' : isRecording ? 'Recording voice note…' : 'Type a message…'} value={content} multiline=true | onChangeText={handleTyping} | editable={!isUploading && !isRecording} |
| INPUT-049 | ELEMENT-426 | 060 | src/components/Friends/FriendsView.jsx:242 | "Search by username…" | placeholder="Search by username…" value={searchQuery} | onChangeText={setSearchQuery} | activeTab === 'add' |
| INPUT-050 | ELEMENT-243 | 015 | ../client/src/components/UI/AppSettingsModal.jsx:409 | "Compact Message Density" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_compact_mode', val, setCompactMode)} | activeTab === 'appearance' |
| INPUT-051 | ELEMENT-244 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:421 | "Press Enter to Send" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_enter_to_send', val, setEnterToSend)} | activeTab === 'messaging' |
| INPUT-052 | ELEMENT-245 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:428 | "Auto-Preview Media & Link Embeds" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_auto_preview', val, setAutoPreview)} | activeTab === 'messaging' |
| INPUT-053 | ELEMENT-246 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:435 | "Auto-Scroll on New Messages" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_auto_scroll', val, setAutoScroll)} | activeTab === 'messaging' |
| INPUT-054 | ELEMENT-247 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:442 | "Display Typing Indicators" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_show_typing', val, setShowTyping)} | activeTab === 'messaging' |
| INPUT-055 | ELEMENT-248 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:449 | "Rich Markdown & Emoji Formatting" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_markdown_enabled', val, setMarkdownEnabled)} | activeTab === 'messaging' |
| INPUT-056 | ELEMENT-249 | 016 | ../client/src/components/UI/AppSettingsModal.jsx:456 | "Message Sent Audio Feedback" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_send_sound', val, setSendSound)} | activeTab === 'messaging' |
| INPUT-057 | ELEMENT-250 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:468 | "Message Alert Chimes" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={handleToggleSound} | activeTab === 'notifications' |
| INPUT-058 | ELEMENT-252 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:518 | "Direct Message Sound Alerts" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_dm_alerts', val, setDmAlerts)} | activeTab === 'notifications' |
| INPUT-059 | ELEMENT-253 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:525 | "Mention Alerts (@all / @username)" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_mention_alerts', val, setMentionAlerts)} | activeTab === 'notifications' |
| INPUT-060 | ELEMENT-255 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:577 | "Incoming Call Ringtone" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_call_chime', val, setCallChime)} | activeTab === 'calls' |
| INPUT-061 | ELEMENT-256 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:584 | "Join Calls With Microphone Muted" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_auto_mute_mic', val, setAutoMuteMic)} | activeTab === 'calls' |
| INPUT-062 | ELEMENT-257 | 017 | ../client/src/components/UI/AppSettingsModal.jsx:591 | "Join Video Calls With Camera Off" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_auto_cam_off', val, setAutoCamOff)} | activeTab === 'calls' |
| INPUT-063 | ELEMENT-258 | 018 | ../client/src/components/UI/AppSettingsModal.jsx:603 | "Share Online Status Dot" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_show_status', val, setShowOnlineStatus)} | activeTab === 'privacy' |
| INPUT-064 | ELEMENT-259 | 018 | ../client/src/components/UI/AppSettingsModal.jsx:610 | "Send Read Receipts" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_read_receipts', val, setSendReadReceipts)} | activeTab === 'privacy' |
| INPUT-065 | ELEMENT-260 | 018 | ../client/src/components/UI/AppSettingsModal.jsx:617 | "Allow Direct Messages" | Boolean switch, checked binding in source. Local setting unless explicitly synced. | onChange={(val) =&gt; updateSetting('nexchat_allow_dms', val, setAllowDms)} | activeTab === 'privacy' |

## Initial state and mapped options

| Source | Binding | Initializer or option set |
| --- | --- | --- |
| ../client/src/App.jsx:31 | [isMemberDrawerOpen, setIsMemberDrawerOpen] | React.useState(false) |
| ../client/src/App.jsx:32 | [isProfileModalOpen, setIsProfileModalOpen] | React.useState(false) |
| ../client/src/App.jsx:33 | [isSearchModalOpen, setIsSearchModalOpen] | React.useState(false) |
| ../client/src/App.jsx:34 | [isSettingsModalOpen, setIsSettingsModalOpen] | React.useState(false) |
| ../client/src/App.jsx:35 | [isSidebarOpen, setIsSidebarOpen] | React.useState(false) |
| ../client/src/App.jsx:36 | [isNotificationDrawerOpen, setIsNotificationDrawerOpen] | React.useState(false) |
| ../client/src/App.jsx:37 | [theme, setTheme] | React.useState(() =&gt; typeof window !== 'undefined' && localStorage.getItem('chat_theme') === 'light' ? 'light' : 'dark' ) |
| ../client/src/components/Auth/AuthModal.jsx:16 | [isLogin, setIsLogin] | useState(true) |
| ../client/src/components/Auth/AuthModal.jsx:17 | [username, setUsername] | useState(localStorage.getItem('saved_chat_username') &#124;&#124; '') |
| ../client/src/components/Auth/AuthModal.jsx:18 | [password, setPassword] | useState(localStorage.getItem('saved_chat_password') &#124;&#124; '') |
| ../client/src/components/Auth/AuthModal.jsx:19 | [email, setEmail] | useState('') |
| ../client/src/components/Auth/AuthModal.jsx:20 | [error, setError] | useState('') |
| ../client/src/components/Auth/AuthModal.jsx:21 | [loading, setLoading] | useState(false) |
| ../client/src/components/Auth/AuthModal.jsx:22 | [focusedInput, setFocusedInput] | useState(null) |
| ../client/src/components/Auth/AuthModal.jsx:23 | [bindTerminal, setBindTerminal] | useState(false) |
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
| ../client/src/components/Chat/CameraModal.jsx:9 | [cameraStream, setCameraStream] | useState(null) |
| ../client/src/components/Chat/CameraModal.jsx:10 | [capturedImage, setCapturedImage] | useState(null) |
| ../client/src/components/Chat/CameraModal.jsx:11 | [cameraErr, setCameraErr] | useState('') |
| ../client/src/components/Chat/CameraModal.jsx:12 | [isUploading, setIsUploading] | useState(false) |
| ../client/src/components/Chat/CameraModal.jsx:13 | [facingMode, setFacingMode] | useState('user') |
| ../client/src/components/Chat/ChatHeader.jsx:28 | [confirmConfig, setConfirmConfig] | useState(null) |
| ../client/src/components/Chat/ChatHeader.jsx:29 | [showSettingsModal, setShowSettingsModal] | useState(false) |
| ../client/src/components/Chat/ContactModal.jsx:9 | [usersList, setUsersList] | useState([]) |
| ../client/src/components/Chat/ContactModal.jsx:10 | [contactSearch, setContactSearch] | useState('') |
| ../client/src/components/Chat/ContactModal.jsx:11 | [customContactName, setCustomContactName] | useState('') |
| ../client/src/components/Chat/ContactModal.jsx:12 | [customContactPhone, setCustomContactPhone] | useState('') |
| ../client/src/components/Chat/MemberDrawer.jsx:14 | [allUsers, setAllUsers] | useState([]) |
| ../client/src/components/Chat/MemberDrawer.jsx:15 | [isAdding, setIsAdding] | useState(true) |
| ../client/src/components/Chat/MemberDrawer.jsx:16 | [selectedUserId, setSelectedUserId] | useState('') |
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
| ../client/src/components/Chat/PollModal.jsx:5 | [pollQuestion, setPollQuestion] | useState('') |
| ../client/src/components/Chat/PollModal.jsx:6 | [pollOptions, setPollOptions] | useState(['', '']) |
| ../client/src/components/Chat/PollModal.jsx:7 | [allowMultiple, setAllowMultiple] | useState(false) |
| ../client/src/components/Chat/ThreadDrawer.jsx:15 | [replies, setReplies] | useState([]) |
| ../client/src/components/Chat/ThreadDrawer.jsx:16 | [loading, setLoading] | useState(false) |
| ../client/src/components/Friends/FriendsView.jsx:10 | [activeTab, setActiveTab] | useState('all') |
| ../client/src/components/Friends/FriendsView.jsx:11 | [friends, setFriends] | useState([]) |
| ../client/src/components/Friends/FriendsView.jsx:12 | [requests, setRequests] | useState({ incoming: [], outgoing: [] }) |
| ../client/src/components/Friends/FriendsView.jsx:13 | [searchQuery, setSearchQuery] | useState('') |
| ../client/src/components/Friends/FriendsView.jsx:14 | [searchResults, setSearchResults] | useState([]) |
| ../client/src/components/Friends/FriendsView.jsx:15 | [loading, setLoading] | useState(false) |
| ../client/src/components/Friends/FriendsView.jsx:16 | [toast, setToast] | useState(null) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:30 | [activeTab, setActiveTab] | useState('general') |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:33 | [details, setDetails] | useState(null) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:34 | [loading, setLoading] | useState(true) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:35 | [error, setError] | useState(null) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:38 | [channelName, setChannelName] | useState(channel?.name &#124;&#124; '') |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:39 | [channelDesc, setChannelDesc] | useState(channel?.description &#124;&#124; '') |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:40 | [savingDetails, setSavingDetails] | useState(false) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:41 | [saveSuccess, setSaveSuccess] | useState(false) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:44 | [availableUsers, setAvailableUsers] | useState([]) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:45 | [selectedAddUserId, setSelectedAddUserId] | useState('') |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:46 | [addingMember, setAddingMember] | useState(false) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:49 | [confirmConfig, setConfirmConfig] | useState(null) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:12 | [name, setName] | useState('') |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:13 | [description, setDescription] | useState('') |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:14 | [users, setUsers] | useState([]) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:15 | [selectedUsers, setSelectedUsers] | useState(new Set()) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:16 | [loading, setLoading] | useState(true) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:17 | [submitting, setSubmitting] | useState(false) |
| ../client/src/components/Sidebar/Sidebar.jsx:32 | [pending,setPending] | useState(0) |
| ../client/src/components/Sidebar/Sidebar.jsx:82 | [showCreateChannel, setShowCreateChannel] | useState(false) |
| ../client/src/components/Sidebar/Sidebar.jsx:83 | [showStartDM, setShowStartDM] | useState(false) |
| ../client/src/components/Sidebar/Sidebar.jsx:84 | [showChannelSettings, setShowChannelSettings] | useState(false) |
| ../client/src/components/Sidebar/Sidebar.jsx:85 | [selectedChannelForSettings, setSelectedChannelForSettings] | useState(null) |
| ../client/src/components/Sidebar/StartDMModal.jsx:12 | [users, setUsers] | useState([]) |
| ../client/src/components/Sidebar/StartDMModal.jsx:13 | [loading, setLoading] | useState(true) |
| ../client/src/components/Sidebar/UserProfilePanel.jsx:17 | [showSettingsModal, setShowSettingsModal] | useState(false) |
| ../client/src/components/Sidebar/UserProfilePanel.jsx:18 | [showStatus, setShowStatus] | useState(() =&gt; { return typeof window !== 'undefined' ? localStorage.getItem('nexchat_show_status') !== 'false' : true; }) |
| ../client/src/components/Social/SocialHub.jsx:41 | [live, setLive] | useState(false) |
| ../client/src/components/Social/SocialHub.jsx:135 | [tab, setTab] | useState('') |
| ../client/src/components/Social/SocialHub.jsx:136 | [data, setData] | useState(null) |
| ../client/src/components/Social/SocialHub.jsx:137 | [query, setQuery] | useState('') |
| ../client/src/components/Social/SocialHub.jsx:138 | [notice, say] | useState('') |
| ../client/src/components/Social/SocialHub.jsx:139 | [busy, setBusy] | useState(false) |
| ../client/src/components/Social/SocialHub.jsx:140 | [dialog, show] | useState(null) |
| ../client/src/components/Social/SocialHub.jsx:141 | [draft, setDraft] | useState(blank) |
| ../client/src/components/Social/SocialHub.jsx:142 | [prefs, changePrefs] | useState(null) |
| ../client/src/components/Social/SocialHub.jsx:143 | [filter, filterBy] | useState('All') |
| ../client/src/components/Social/SocialHub.jsx:147 | [limit, setLimit] | useState(20) |
| ../client/src/components/UI/AnnouncementBanner.jsx:55 | [announcements, setAnnouncements] | useState([]) |
| ../client/src/components/UI/AnnouncementBanner.jsx:56 | [selectedAnnouncement, setSelectedAnnouncement] | useState(null) |
| ../client/src/components/UI/AnnouncementBanner.jsx:57 | [dismissedIds, setDismissedIds] | useState([]) |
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
| ../client/src/components/UI/ForwardModal.jsx:7 | [query, setQuery] | useState('') |
| ../client/src/components/UI/MediaPreviewModal.jsx:19 | [zoom, setZoom] | useState(1) |
| ../client/src/components/UI/MediaPreviewModal.jsx:20 | [isDownloading, setIsDownloading] | useState(false) |
| ../client/src/components/UI/SearchModal.jsx:11 | [query, setQuery] | useState('') |
| ../client/src/components/UI/SearchModal.jsx:12 | [results, setResults] | useState([]) |
| ../client/src/components/UI/SearchModal.jsx:13 | [loading, setLoading] | useState(false) |
| ../client/src/context/AuthContext.jsx:7 | [user, setUser] | useState(null) |
| ../client/src/context/AuthContext.jsx:8 | [token, setToken] | useState(() =&gt; { if (typeof window !== 'undefined') { return localStorage.getItem('chat_token') &#124;&#124; null; } return null; }) |
| ../client/src/context/AuthContext.jsx:14 | [loading, setLoading] | useState(true) |
| ../client/src/context/CallContext.jsx:21 | [callState, setCallState] | useState('idle') |
| ../client/src/context/CallContext.jsx:25 | [isVideo, setIsVideo] | useState(true) |
| ../client/src/context/CallContext.jsx:26 | [activeCallChannelId, setActiveCallChannelId] | useState(null) |
| ../client/src/context/CallContext.jsx:27 | [incomingCall, setIncomingCall] | useState(null) |
| ../client/src/context/CallContext.jsx:29 | [localStream, setLocalStream] | useState(null) |
| ../client/src/context/CallContext.jsx:30 | [remoteStreams, setRemoteStreams] | useState({}) |
| ../client/src/context/CallContext.jsx:32 | [isMicMuted, setIsMicMuted] | useState(false) |
| ../client/src/context/CallContext.jsx:33 | [isCameraOff, setIsCameraOff] | useState(false) |
| ../client/src/context/CallContext.jsx:34 | [isScreenSharing, setIsScreenSharing] | useState(false) |
| ../client/src/context/CallContext.jsx:35 | [isMinimized, setIsMinimized] | useState(false) |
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
| ../client/src/context/SocketContext.jsx:9 | [socket, setSocket] | useState(null) |
| ../client/src/context/SocketContext.jsx:10 | [isConnected, setIsConnected] | useState(false) |
| ../client/src/context/SocketContext.jsx:11 | [connectionState, setConnectionState] | useState('disconnected') |
| ../client/src/context/SocketContext.jsx:12 | [onlineUsers, setOnlineUsers] | useState(new Map()) |
| mobile-web/Conversation.jsx:80 | [expanded,setExpanded] | useState(false) |
| mobile-web/Discover.jsx:13 | [people,setPeople] | useState(null) |
| mobile-web/Discover.jsx:14 | [busy,setBusy] | useState(false) |
| mobile-web/Discover.jsx:15 | [error,setError] | useState('') |
| mobile-web/Discover.jsx:16 | [intro,setIntro] | useState("Hi! I'd like to chat.") |
| mobile-web/Discover.jsx:17 | [round,restart] | React.useReducer(n=&gt;n+1,0) |
| mobile-web/Discover.jsx:22 | [options,setOptions] | useState(false) |
| mobile-web/Dock.jsx:14 | items | [ ['Messages', RiMessage3Line], ['Friends', RiUserHeartLine], ['Communities', RiCommunityLine], ['Circles', RiGroupLine], ['Requests', RiMailLine] ] |
| mobile-web/Dock.jsx:32 | [position, setPosition] | useState(dockPosition) |
| mobile-web/Dock.jsx:152 | [pending,setPending] | useState([]) |
| mobile-web/Dock.jsx:153 | [social,setSocial] | useState({joined:[],circles:[],shared:[]}) |
| mobile-web/Dock.jsx:211 | primaryFilters | ['All','Direct Messages','Channels'] |
| mobile-web/Dock.jsx:212 | moreFilters | ['Communities','Circles','Requests'] |
| mobile-web/Dock.jsx:215 | [expanded,setExpanded] | useState(false) |
| mobile-web/Dock.jsx:261 | [query,setQuery] | useState(null) |
| mobile-web/Dock.jsx:262 | [filter,setFilter] | useState('All') |
| mobile-web/Dock.jsx:324 | [draft,setDraft] | useState({displayName:nameOf(user),statusText:user.statusText&#124;&#124;'',status:user.status&#124;&#124;'online',avatar:user.avatar&#124;&#124;''}) |
| mobile-web/Dock.jsx:325 | [busy,setBusy] | useState(false) |
| mobile-web/Dock.jsx:326 | [error,setError] | useState('') |
| mobile-web/Dock.jsx:367 | [tab,setTab] | useState('All Friends') |
| mobile-web/Dock.jsx:368 | [query,setQuery] | useState('') |
| mobile-web/Dock.jsx:369 | [rows,setRows] | useState([]) |
| mobile-web/Dock.jsx:370 | [unavailable,setUnavailable] | useState(null) |
| mobile-web/Dock.jsx:371 | [error,setError] | useState('') |
| mobile-web/Dock.jsx:372 | [busy,setBusy] | useState(false) |
| mobile-web/Dock.jsx:373 | [version,reload] | React.useReducer(v=&gt;v+1,0) |
| mobile-web/MessageActions.jsx:6 | quick | [ ['👍','thumbs up'], ['❤️','heart'], ['😂','laugh'], ['😮','surprise'], ['🔥','fire'] ] |
| mobile-web/MessageActions.jsx:14 | [picking,setPicking] | useState(false) |
| mobile-web/Settings.jsx:23 | [handle,setHandle] | useState(user.handle) |
| mobile-web/Settings.jsx:24 | [menu,setMenu] | useState(false) |
| mobile-web/Settings.jsx:25 | [dialog,setDialog] | useState(null) |
| src/app/chat.jsx:19 | [panel, setPanel] | useState(null) |
| src/app/chat.jsx:20 | [value, setValue] | useState('') |
| src/app/chat.jsx:21 | [busy, setBusy] | useState(false) |
| src/app/login.jsx:11 | [signUp, setSignUp] | useState(false) |
| src/app/login.jsx:12 | [username, setUsername] | useState('') |
| src/app/login.jsx:13 | [email, setEmail] | useState('') |
| src/app/login.jsx:14 | [password, setPassword] | useState('') |
| src/app/login.jsx:15 | [loading, setLoading] | useState(false) |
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
| src/components/Friends/FriendsView.jsx:11 | [activeTab, setActiveTab] | useState('all') |
| src/components/Friends/FriendsView.jsx:12 | [friends, setFriends] | useState([]) |
| src/components/Friends/FriendsView.jsx:13 | [requests, setRequests] | useState({ incoming: [], outgoing: [] }) |
| src/components/Friends/FriendsView.jsx:14 | [searchQuery, setSearchQuery] | useState('') |
| src/components/Friends/FriendsView.jsx:15 | [searchResults, setSearchResults] | useState([]) |
| src/components/Friends/FriendsView.jsx:16 | [loading, setLoading] | useState(false) |
| src/components/MobileClient.jsx:23 | origins | ['*'] |
| src/components/MobileClient.jsx:35 | [light, setLight] | useState(false) |
| src/components/MobileClient.jsx:36 | [generation, setGeneration] | useState(0) |
| src/components/ScreenEntrance.jsx:6 | [progress] | useState(() =&gt; new Animated.Value(1)) |
| src/context/AuthContext.jsx:10 | [user, setUser] | useState(null) |
| src/context/AuthContext.jsx:11 | [token, setToken] | useState(null) |
| src/context/AuthContext.jsx:12 | [loading, setLoading] | useState(true) |
| src/context/CallContext.jsx:11 | [callState, setCallState] | useState('idle') |
| src/context/CallContext.jsx:12 | [isVideo, setIsVideo] | useState(true) |
| src/context/CallContext.jsx:13 | [activeCallChannelId, setActiveCallChannelId] | useState(null) |
| src/context/CallContext.jsx:14 | [incomingCall, setIncomingCall] | useState(null) |
| src/context/CallContext.jsx:15 | [isMicMuted, setIsMicMuted] | useState(false) |
| src/context/CallContext.jsx:16 | [isCameraOff, setIsCameraOff] | useState(false) |
| src/context/ChatContext.jsx:21 | [channels, setChannels] | useState([]) |
| src/context/ChatContext.jsx:22 | [activeChannelId, setActiveChannelId] | useState(null) |
| src/context/ChatContext.jsx:23 | [messages, setMessages] | useState([]) |
| src/context/ChatContext.jsx:24 | [typingUsers, setTypingUsers] | useState({}) |
| src/context/ChatContext.jsx:25 | [unreadCounts, setUnreadCounts] | useState({}) |
| src/context/ChatContext.jsx:26 | [activeThread, setActiveThread] | useState(null) |
| src/context/ChatContext.jsx:27 | [replyingTo, setReplyingTo] | useState(null) |
| src/context/ChatContext.jsx:28 | [searchQuery, setSearchQuery] | useState('') |
| src/context/ChatContext.jsx:29 | [loadingMessages, setLoadingMessages] | useState(false) |
| src/context/ChatContext.jsx:30 | [notifications, setNotifications] | useState([]) |
| src/context/ChatContext.jsx:31 | [previewMedia, setPreviewMedia] | useState(null) |
| src/context/ChatContext.jsx:32 | [pinnedMessages, setPinnedMessages] | useState({}) |
| src/context/SocketContext.jsx:10 | [socket, setSocket] | useState(null) |
| src/context/SocketContext.jsx:11 | [isConnected, setIsConnected] | useState(false) |
| src/context/SocketContext.jsx:12 | [connectionState, setConnectionState] | useState('disconnected') |
| src/context/SocketContext.jsx:13 | [onlineUsers, setOnlineUsers] | useState({}) |

## Validation, transformations and submission evidence

Match bindings by file and enclosing function. Missing defaults, ranges, duplicate guards, custom controls and database bindings are unknown. Expressions show source behavior only. Cross-reference 04 by endpoint and model.

| Source | Branch |
| --- | --- |
| mobile-web/Discover.jsx:48 | setError('');setPeople(null); |
| mobile-web/Discover.jsx:53 | }).catch(e=&gt;{if(live){setError(e.message);setPeople([]);}}); |
| mobile-web/Discover.jsx:58 | if(locked.current&#124;&#124;gesture.current&#124;&#124;options&#124;&#124;e.button!==0&#124;&#124;e.target.closest('button'))return; |
| mobile-web/Discover.jsx:89 | if(locked.current&#124;&#124;!active&#124;&#124;gesture.current)return; |
| mobile-web/Discover.jsx:91 | locked.current=true;setBusy(true);setError('');setOptions(false); |
| mobile-web/Discover.jsx:96 | setPeople(old=&gt;old.slice(1)); |
| mobile-web/Discover.jsx:98 | } catch(e){if(mounted.current){reset();setError(e.message);}} |
| mobile-web/Discover.jsx:99 | finally {locked.current=false;setBusy(false);} |
| mobile-web/Discover.jsx:102 | if(locked.current&#124;&#124;gesture.current&#124;&#124;!active)return; |
| mobile-web/Discover.jsx:104 | setBusy(true);setError(''); |
| mobile-web/Discover.jsx:107 | await api.social(token,'/requests','POST',{to:active.id,intro:intro.trim()}); |
| mobile-web/Discover.jsx:108 | if(mounted.current)onSent(active,intro.trim()); |
| mobile-web/Discover.jsx:114 | } catch(e){setError(e.message);} finally {locked.current=false;setBusy(false);} |
| mobile-web/Discover.jsx:118 | {error && &lt;p role="alert"&gt;{error}&lt;/p&gt;} |
| mobile-web/Discover.jsx:125 | {people.slice(0,3).map((person,i)=&gt;&lt;motion.article key={person.id} |
| mobile-web/Discover.jsx:143 | {person.interests?.slice(0,2).map(tag=&gt;&lt;span key={tag}&gt;{tag}&lt;/span&gt;)} |
| mobile-web/Discover.jsx:164 | &lt;button className="nc-primary" disabled={busy&#124;&#124;active.messaging==='off'&#124;&#124;(request&&!intro.trim())} onClick={chat}&gt; |
| mobile-web/Dock.jsx:22 | {person.avatar ? &lt;img src={person.avatar} alt=""/&gt; : Array.from(nameOf(person))[0]?.toUpperCase()} |
| mobile-web/Dock.jsx:84 | event.preventDefault(); |
| mobile-web/Dock.jsx:187 | if(!channelsReady && page==='home') return &lt;p role="status"&gt;Loading conversations…&lt;/p&gt;; |
| mobile-web/Dock.jsx:274 | const matches=text=&gt;text.toLowerCase().includes((query&#124;&#124;'').trim().toLowerCase()); |
| mobile-web/Dock.jsx:314 | {query?.trim()?'No matching conversations':filter==='Circles'?'No circle chats or updates yet':filter==='All'?'No conversations yet':'No '+filter.toLowerCase()+' yet'} |
| mobile-web/Dock.jsx:329 | setBusy(true); setError(''); |
| mobile-web/Dock.jsx:330 | try {await action();} catch(e){setError(e.message);} finally {setBusy(false);} |
| mobile-web/Dock.jsx:333 | e.preventDefault(); |
| mobile-web/Dock.jsx:334 | if(!busy) run(async()=&gt;{ |
| mobile-web/Dock.jsx:335 | await updateProfile({...draft,displayName:draft.displayName.trim()}); |
| mobile-web/Dock.jsx:358 | {error && &lt;p role="alert"&gt;{error}&lt;/p&gt;} |
| mobile-web/Dock.jsx:359 | &lt;button className="nc-primary" disabled={busy&#124;&#124;!draft.displayName.trim()}&gt;{busy?'Saving…':'Continue'}&lt;/button&gt; |
| mobile-web/Dock.jsx:384 | setRows(null);setError(''); |
| mobile-web/Dock.jsx:392 | const users=tab==='All Friends'?await api.getFriends(token):query.trim()?await api.searchUsersForFriends(token,query.trim()):[]; |
| mobile-web/Dock.jsx:396 | } catch(e){if(live)setError(e.message);} |
| mobile-web/Dock.jsx:401 | setBusy(true);setError(''); |
| mobile-web/Dock.jsx:402 | try {await action();reload();} catch(e){setError(e.message);} finally {setBusy(false);} |
| mobile-web/Dock.jsx:405 | setBusy(true);setError(''); |
| mobile-web/Dock.jsx:410 | } catch(e){ |
| mobile-web/Dock.jsx:412 | else if(e.code!=='REQUEST_REQUIRED')setError(e.message); |
| mobile-web/Dock.jsx:413 | } finally {setBusy(false);} |
| mobile-web/Dock.jsx:420 | {error && &lt;p role="alert"&gt;{error}&lt;/p&gt;} |
| mobile-web/Dock.jsx:433 | ? &lt;small role="status"&gt;Chat unavailable&lt;/small&gt; |
| mobile-web/MessageActions.jsx:33 | event.preventDefault(); |
| mobile-web/MessageActions.jsx:54 | onCancel={e=&gt;{e.preventDefault();close();}}&gt; |
| mobile-web/Settings.jsx:30 | social(token,'?q=').then(data=&gt;{if(live)setHandle(data.me?.handle);}).catch(()=&gt;{}); |
| mobile-web/SocialPages.jsx:35 | &lt;span aria-hidden="true"&gt;{Array.from(name)[0].toUpperCase()}&lt;/span&gt; |
| mobile-web/build.cjs:16 | return source.slice(0, start) + source.slice(end + 9); |
| mobile-web/build.cjs:65 | .replace('await login(username, password)', 'await login(username.trim(), password)') |
| mobile-web/build.cjs:66 | .replace('await register({ username, password, email })', 'await register({ username: username.trim(), password, email: email.trim() })'); |
| mobile-web/build.cjs:77 | s = s.slice(0, start) + s.slice(end + '&lt;/nav&gt;'.length); |
| mobile-web/build.cjs:93 | if (request &lt; 0 &#124;&#124; controls &lt; 0 &#124;&#124; !s.slice(request,controls).includes('{r.intro}')) throw Error('Review mobile request card'); |
| mobile-web/build.cjs:94 | s = s.slice(0,request) + '&lt;article className="nx-card nc-request" key={r.id}&gt;&lt;RequestInfo request={r}/&gt;' + s.slice(controls); |
| mobile-web/build.cjs:110 | s = "import Settings from 'mobile-settings';\n" + s.slice(0,start) + |
| mobile-web/build.cjs:112 | s.slice(body,footer).replace("activeTab === 'calls'", "activeTab === 'notifications'") + |
| mobile-web/build.cjs:113 | '&lt;/Settings&gt;' + s.slice(end + '&lt;/motion.div&gt;'.length); |
| mobile-web/build.cjs:118 | s = s.slice(0, row) + s.slice(row).replace('&lt;div style={{', '&lt;div className="nx-setting-choice" style={{'); |
| mobile-web/build.cjs:133 | s = s.slice(0,start) + `&lt;Workspace key={user.id} page={page} go={go} open={dockOpen} |
| mobile-web/build.cjs:136 | ` + s.slice(end); |
| mobile-web/build.cjs:141 | if(frame&lt;0 &#124;&#124; finish&lt;header &#124;&#124; !s.slice(header,finish).includes('&lt;MessageInput /&gt;')) throw Error('Review chat frame'); |
| mobile-web/build.cjs:142 | s=s.slice(0,frame)+'&lt;ConversationFrame&gt;'+s.slice(frame+2,finish)+'&lt;/ConversationFrame&gt;'+s.slice(finish+3); |
| mobile-web/build.cjs:146 | s=(s.slice(0,drawer)+s.slice(main)).replace(/^import Sidebar .*$/m,'').replace(/^.*const \[isSidebarOpen,.*$/m,''); |
| mobile-web/build.cjs:155 | s = replace(s, 'if (isDownloading) return;', "if (/^https:/i.test(url)) { window.open(url, '_blank'); return; } if (isDownloading) return;"); |
| mobile-web/build.cjs:181 | const buttons = s.slice(first,last).replace(/whileHover=\{\{[^}]+\}\}/g,''); |
| mobile-web/build.cjs:183 | s.slice(0,hover) + `tabIndex={0} aria-haspopup="dialog" |
| mobile-web/build.cjs:184 | onContextMenu={e=&gt;{e.preventDefault(); if(!selectionMode)setShowActions(true);}} |
| mobile-web/build.cjs:187 | e.preventDefault();setShowActions(true); |
| mobile-web/build.cjs:190 | ` + s.slice(touch,menu) + |
| mobile-web/build.cjs:193 | &lt;/MessageActions&gt;}` + s.slice(close); |
| mobile-web/build.cjs:202 | s = s.slice(0,avatar) + s.slice(bubble,meta) + |
| mobile-web/build.cjs:204 | s.slice(quote,bubbleEnd) + |
| mobile-web/build.cjs:206 | s.slice(bubbleEnd); |
| mobile-web/build.cjs:228 | s = "import { ConversationHeader } from 'mobile-conversation';\n" + s.slice(0,start) + |
| mobile-web/build.cjs:231 | ` + s.slice(actions,end+9) + '&lt;/ConversationHeader&gt;' + s.slice(dialogs); |
| mobile-web/build.cjs:268 | pack().catch(err =&gt; { console.error(err); process.exitCode = 1; }); |
| mobile-web/navigation.jsx:6 | event.preventDefault(); |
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
| src/app/index.jsx:11 | if (!loading && token) { |
| src/app/index.jsx:13 | } else if (!loading && !token) { |
| src/app/index.jsx:18 | if (loading) { |
| src/app/login.jsx:19 | if (loading) return; |
| src/app/login.jsx:20 | const name = username.trim(); |
| src/app/login.jsx:21 | const address = email.trim(); |
| src/app/login.jsx:23 | return Alert.alert('Missing details', 'Please fill in all fields.'); |
| src/app/login.jsx:25 | if (signUp && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) { |
| src/app/login.jsx:26 | return Alert.alert('Invalid email', 'Enter a valid email address.'); |
| src/app/login.jsx:28 | setLoading(true); |
| src/app/login.jsx:36 | } catch (err) { |
| src/app/login.jsx:37 | Alert.alert(signUp ? 'Registration failed' : 'Sign in failed', |
| src/app/login.jsx:40 | setLoading(false); |
| src/app/login.jsx:72 | {signUp ? (loading ? 'Creating account...' : 'Create account') : (loading ? 'Signing in...' : 'Sign in')} |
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
| src/components/Friends/FriendsView.jsx:22 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:31 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:44 | if (activeTab === 'add' && searchQuery.trim().length &gt; 0) { |
| src/components/Friends/FriendsView.jsx:46 | setLoading(true); |
| src/components/Friends/FriendsView.jsx:50 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:53 | setLoading(false); |
| src/components/Friends/FriendsView.jsx:65 | Alert.alert('Request sent!'); |
| src/components/Friends/FriendsView.jsx:66 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:67 | Alert.alert('Failed to send request', err.message &#124;&#124; 'Failed to send request'); |
| src/components/Friends/FriendsView.jsx:75 | Alert.alert('Friend request accepted'); |
| src/components/Friends/FriendsView.jsx:76 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:77 | Alert.alert('Failed to accept request', err.message &#124;&#124; 'Failed to accept request'); |
| src/components/Friends/FriendsView.jsx:85 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:86 | Alert.alert('Failed to decline request', err.message &#124;&#124; 'Failed to decline request'); |
| src/components/Friends/FriendsView.jsx:91 | const ok = Alert.alert( |
| src/components/Friends/FriendsView.jsx:100 | Alert.alert('Friend removed'); |
| src/components/Friends/FriendsView.jsx:101 | } catch (err) { |
| src/components/Friends/FriendsView.jsx:102 | Alert.alert('Failed to remove friend', err.message &#124;&#124; 'Failed to remove friend'); |
| src/components/Friends/FriendsView.jsx:148 | {requests.incoming.length &gt; 0 && ( |
| src/components/Friends/FriendsView.jsx:180 | {requests.incoming.length &gt; 0 && ( |
| src/components/Friends/FriendsView.jsx:206 | {requests.outgoing.length &gt; 0 && ( |
| src/components/Friends/FriendsView.jsx:250 | {!loading && searchResults.length &gt; 0 && ( |
| src/components/Friends/FriendsView.jsx:270 | {!loading && searchQuery.trim().length &gt; 0 && searchResults.length === 0 && ( |
| src/components/MobileClient.jsx:14 | if (/^https:\/\//i.test(url) && !url.startsWith(baseUrl)) { |
| src/components/MobileClient.jsx:15 | Linking.openURL(url).catch(() =&gt; Alert.alert('Unable to open link')); |
| src/components/MobileClient.jsx:47 | if (url !== baseUrl && url !== baseUrl.slice(0, -1) && url !== 'about:blank') return; |
| src/components/MobileClient.jsx:52 | pending.current.then(() =&gt; SecureStore.getItemAsync(key)).catch(() =&gt; null).then(token =&gt; { |
| src/components/MobileClient.jsx:58 | .catch(() =&gt; Alert.alert('Could not update saved login')); |
| src/components/ScreenEntrance.jsx:25 | }).catch(() =&gt; {}); |
| src/context/AuthContext.jsx:19 | } catch (e) { |
| src/context/AuthContext.jsx:22 | setLoading(false); |
| src/context/AuthContext.jsx:31 | } catch (e) {} |
| src/context/AuthContext.jsx:40 | } catch (e) {} |
| src/context/AuthContext.jsx:50 | } catch (e) {} |
| src/context/AuthContext.jsx:70 | } catch (err) { |
| src/context/ChatContext.jsx:40 | } catch (err) { |
| src/context/ChatContext.jsx:67 | } catch (err) { |
| src/context/ChatContext.jsx:171 | return remaining.length &gt; 0 ? remaining[0].id : null; |
| src/context/ChatContext.jsx:223 | } catch (err) { |
| src/context/ChatContext.jsx:234 | setActiveChannelId(remaining.length &gt; 0 ? remaining[0].id : null); |
| src/context/ChatContext.jsx:240 | } catch (err) { |
| src/context/SocketContext.jsx:44 | if (err.message && err.message.includes('Authentication error')) { |
| src/services/api.js:22 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Login failed'); |
| src/services/api.js:33 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Registration failed'); |
| src/services/api.js:42 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch user profile'); |
| src/services/api.js:53 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update profile'); |
| src/services/api.js:100 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to send request'); |
| src/services/api.js:110 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to accept request'); |
| src/services/api.js:120 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to decline request'); |
| src/services/api.js:130 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to remove friend'); |
| src/services/api.js:139 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch channels'); |
| src/services/api.js:148 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch channel details'); |
| src/services/api.js:159 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update channel'); |
| src/services/api.js:170 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to create channel'); |
| src/services/api.js:181 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to add member'); |
| src/services/api.js:191 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to remove member'); |
| src/services/api.js:202 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to add admin'); |
| src/services/api.js:212 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to remove admin'); |
| src/services/api.js:223 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to open DM channel'); |
| src/services/api.js:236 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch messages'); |
| src/services/api.js:269 | } catch (e) { |
| src/services/api.js:273 | if (!res.ok) throw new Error(data.error &#124;&#124; 'File upload failed'); |
| src/services/api.js:285 | } catch (e) { |
| src/services/api.js:288 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to delete message'); |
| src/services/api.js:300 | } catch (e) { |
| src/services/api.js:303 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to delete channel'); |
| src/services/api.js:312 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Admin verification failed'); |
| src/services/api.js:321 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch admin overview'); |
| src/services/api.js:330 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch system health'); |
| src/services/api.js:343 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch analytics data'); |
| src/services/api.js:360 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch users'); |
| src/services/api.js:369 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch user details'); |
| src/services/api.js:380 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update user role'); |
| src/services/api.js:391 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update user account status'); |
| src/services/api.js:408 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch channels'); |
| src/services/api.js:417 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch channel details'); |
| src/services/api.js:428 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update channel archive state'); |
| src/services/api.js:439 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to delete channel'); |
| src/services/api.js:464 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch reports'); |
| src/services/api.js:473 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch report details'); |
| src/services/api.js:484 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to assign report'); |
| src/services/api.js:495 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update report status'); |
| src/services/api.js:506 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to issue warning'); |
| src/services/api.js:517 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to suspend user'); |
| src/services/api.js:528 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to restore user'); |
| src/services/api.js:539 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to restrict message'); |
| src/services/api.js:550 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to restrict channel'); |
| src/services/api.js:561 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch appeals'); |
| src/services/api.js:572 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to decide appeal'); |
| src/services/api.js:583 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to submit report'); |
| src/services/api.js:594 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to submit appeal'); |
| src/services/api.js:601 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch announcements'); |
| src/services/api.js:608 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch public settings'); |
| src/services/api.js:623 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch announcements'); |
| src/services/api.js:632 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch announcement details'); |
| src/services/api.js:643 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to create announcement'); |
| src/services/api.js:654 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update announcement'); |
| src/services/api.js:665 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update announcement status'); |
| src/services/api.js:675 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to delete announcement'); |
| src/services/api.js:684 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch platform settings'); |
| src/services/api.js:695 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update platform settings'); |
| src/services/api.js:704 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch storage metrics'); |
| src/services/api.js:720 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch storage files'); |
| src/services/api.js:730 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to scan for orphaned media'); |
| src/services/api.js:741 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to clean up orphaned file'); |
| src/services/api.js:761 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch audit logs'); |
| src/services/sound.js:11 | } catch (e) { |
| src/services/sound.js:29 | } catch (e) {} |
| src/services/sound.js:37 | } catch (e) {} |
| ../client/src/components/Auth/AuthModal.jsx:26 | e.preventDefault(); |
| ../client/src/components/Auth/AuthModal.jsx:27 | setError(''); |
| ../client/src/components/Auth/AuthModal.jsx:28 | setLoading(true); |
| ../client/src/components/Auth/AuthModal.jsx:42 | } catch (err) { |
| ../client/src/components/Auth/AuthModal.jsx:43 | setError(err.message); |
| ../client/src/components/Auth/AuthModal.jsx:45 | setLoading(false); |
| ../client/src/components/Auth/AuthModal.jsx:314 | cursor: loading ? 'not-allowed' : 'pointer', |
| ../client/src/components/Auth/AuthModal.jsx:323 | if (!loading) e.currentTarget.style.backgroundColor = '#6366F1'; |
| ../client/src/components/Auth/AuthModal.jsx:326 | if (!loading) e.currentTarget.style.backgroundColor = '#6366F1'; |
| ../client/src/components/Auth/AuthModal.jsx:330 | &lt;span&gt;{loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}&lt;/span&gt; |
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
| ../client/src/components/Chat/CameraModal.jsx:28 | .catch(err =&gt; { |
| ../client/src/components/Chat/CameraModal.jsx:59 | } catch (err) { |
| ../client/src/components/Chat/CameraModal.jsx:126 | {isUploading ? 'Uploading...' : 'Attach Photo'} |
| ../client/src/components/Chat/ContactModal.jsx:18 | .catch(err =&gt; console.error('Error fetching users:', err)); |
| ../client/src/components/Chat/ContactModal.jsx:53 | .filter(u =&gt; u.id !== user.id && u.username.toLowerCase().includes(contactSearch.toLowerCase())) |
| ../client/src/components/Chat/ContactModal.jsx:101 | disabled={!customContactName.trim()} |
| ../client/src/components/Chat/ContactModal.jsx:102 | onClick={() =&gt; onSendContact({ name: customContactName.trim(), phone: customContactPhone.trim() &#124;&#124; '+1 (555) 000-0000' })} |
| ../client/src/components/Chat/MemberDrawer.jsx:25 | } catch (err) { |
| ../client/src/components/Chat/MemberDrawer.jsx:43 | } catch (err) { |
| ../client/src/components/Chat/MemberDrawer.jsx:55 | } catch (err) { |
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
| ../client/src/components/Chat/PollModal.jsx:10 | e.preventDefault(); |
| ../client/src/components/Chat/PollModal.jsx:11 | const validOpts = pollOptions.map(o =&gt; o.trim()).filter(Boolean); |
| ../client/src/components/Chat/PollModal.jsx:12 | if (!pollQuestion.trim() &#124;&#124; validOpts.length &lt; 2) { |
| ../client/src/components/Chat/PollModal.jsx:18 | question: pollQuestion.trim(), |
| ../client/src/components/Chat/PollModal.jsx:78 | {pollOptions.length &gt; 2 && ( |
| ../client/src/components/Chat/PollModal.jsx:86 | {pollOptions.length &lt; 10 && ( |
| ../client/src/components/Chat/ThreadDrawer.jsx:23 | setLoading(true); |
| ../client/src/components/Chat/ThreadDrawer.jsx:27 | } catch (err) { |
| ../client/src/components/Chat/ThreadDrawer.jsx:30 | if (isMounted) setLoading(false); |
| ../client/src/components/Chat/ThreadDrawer.jsx:103 | {loading ? ( |
| ../client/src/components/Friends/FriendsView.jsx:27 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:36 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:47 | if (activeTab === 'add' && searchQuery.trim().length &gt; 0) { |
| ../client/src/components/Friends/FriendsView.jsx:49 | setLoading(true); |
| ../client/src/components/Friends/FriendsView.jsx:53 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:56 | setLoading(false); |
| ../client/src/components/Friends/FriendsView.jsx:70 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:80 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:89 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:100 | } catch (err) { |
| ../client/src/components/Friends/FriendsView.jsx:132 | {requests.incoming.length &gt; 0 && ( |
| ../client/src/components/Friends/FriendsView.jsx:197 | {requests.incoming.length &gt; 0 && ( |
| ../client/src/components/Friends/FriendsView.jsx:239 | {requests.outgoing.length &gt; 0 && ( |
| ../client/src/components/Friends/FriendsView.jsx:306 | {!loading && searchResults.length &gt; 0 && ( |
| ../client/src/components/Friends/FriendsView.jsx:331 | {!loading && searchQuery.trim().length &gt; 0 && searchResults.length === 0 && ( |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:58 | setLoading(true); |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:59 | setError(null); |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:72 | } catch (uErr) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:76 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:78 | setError(err.message &#124;&#124; 'Failed to load settings'); |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:80 | setLoading(false); |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:90 | if (e) e.preventDefault(); |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:91 | if (!channelName.trim()) return; |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:96 | name: channelName.trim(), |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:97 | description: channelDesc.trim() |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:105 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:124 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:146 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:166 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:188 | } catch (err) { |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:332 | {loading ? ( |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:543 | {isAdmin && availableUsers.length &gt; 0 && ( |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:22 | .catch(err =&gt; console.error("Failed to load friends", err)) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:23 | .finally(() =&gt; setLoading(false)); |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:34 | e.preventDefault(); |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:35 | if (!name.trim()) return; |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:47 | } catch (err) { |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:108 | {loading ? ( |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:143 | &lt;motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="btn btn-primary" disabled={!name.trim() &#124;&#124; submitting}&gt; |
| ../client/src/components/Sidebar/Sidebar.jsx:35 | const update=()=&gt;social(token,'/pending').then(data=&gt;{if(active)setPending(data.count&#124;&#124;0);}).catch(()=&gt;{}); |
| ../client/src/components/Sidebar/Sidebar.jsx:52 | event.preventDefault(); |
| ../client/src/components/Sidebar/StartDMModal.jsx:20 | .finally(() =&gt; setLoading(false)); |
| ../client/src/components/Sidebar/StartDMModal.jsx:29 | } catch (err) { |
| ../client/src/components/Social/SocialHub.jsx:113 | if (!result &#124;&#124; !found(result.data)) error('Choose a clear NexChat QR code.'); |
| ../client/src/components/Social/SocialHub.jsx:165 | } catch (e) { |
| ../client/src/components/Social/SocialHub.jsx:205 | e.preventDefault(); |
| ../client/src/components/Social/SocialHub.jsx:223 | const match = /^nexchat:(NX-[a-z0-9]{1,19})$/i.exec(value.trim()); |
| ../client/src/components/Social/SocialHub.jsx:243 | if (locked.current) return; |
| ../client/src/components/Social/SocialHub.jsx:245 | setBusy(true); |
| ../client/src/components/Social/SocialHub.jsx:258 | } catch (e) { |
| ../client/src/components/Social/SocialHub.jsx:262 | setBusy(false); |
| ../client/src/components/Social/SocialHub.jsx:306 | e.preventDefault(); |
| ../client/src/components/Social/SocialHub.jsx:360 | &lt;button className="nx-primary" disabled={busy &#124;&#124; !draft.name.trim()}&gt; |
| ../client/src/components/Social/SocialHub.jsx:383 | e.preventDefault(); |
| ../client/src/components/Social/SocialHub.jsx:514 | {people.slice(0, limit).map((p) =&gt; ( |
| ../client/src/components/Social/SocialHub.jsx:531 | .filter(Boolean) |
| ../client/src/components/Social/SocialHub.jsx:555 | {people.length &gt; limit && &lt;button className="nx-more" onClick={() =&gt; setLimit(n =&gt; n + 20)}&gt; |
| ../client/src/components/Social/SocialHub.jsx:559 | {rooms.length &gt; 0 && ( |
| ../client/src/components/Social/SocialHub.jsx:562 | &lt;div className="nx-grid"&gt;{rooms.slice(0, 6).map((c) =&gt; community(c, false))}&lt;/div&gt; |
| ../client/src/components/Social/SocialHub.jsx:810 | {notice && &lt;div role="status"&gt;{notice}&lt;/div&gt;} |
| ../client/src/components/UI/AnnouncementBanner.jsx:67 | } catch (e) { |
| ../client/src/components/UI/AnnouncementBanner.jsx:78 | .catch(err =&gt; { |
| ../client/src/components/UI/AnnouncementBanner.jsx:108 | } catch (e) {} |
| ../client/src/components/UI/AppSettingsModal.jsx:145 | } catch (err) { |
| ../client/src/components/UI/AppSettingsModal.jsx:162 | } catch (e) { |
| ../client/src/components/UI/ConnectionBanner.jsx:35 | role="status" |
| ../client/src/components/UI/ForwardModal.jsx:17 | return name?.toLowerCase().includes(query.toLowerCase()); |
| ../client/src/components/UI/MediaPreviewModal.jsx:40 | const isImage = fileType === 'image' &#124;&#124; contentType === 'sticker' &#124;&#124; (fileName && /\.(jpg&#124;jpeg&#124;png&#124;gif&#124;webp&#124;svg)$/i.test(fileName)) &#124;&#124; (url && /\.(jpg&#124… |
| ../client/src/components/UI/MediaPreviewModal.jsx:41 | const isVideo = fileType === 'video' &#124;&#124; (fileName && /\.(mp4&#124;webm&#124;mov&#124;mkv)$/i.test(fileName)); |
| ../client/src/components/UI/MediaPreviewModal.jsx:42 | const isAudio = fileType === 'audio' &#124;&#124; (fileName && /\.(mp3&#124;wav&#124;ogg&#124;m4a&#124;webm)$/i.test(fileName)); |
| ../client/src/components/UI/MediaPreviewModal.jsx:43 | const isDocument = (fileName && /\.(pdf&#124;doc&#124;docx&#124;xls&#124;xlsx&#124;ppt&#124;pptx&#124;csv&#124;rtf&#124;txt)$/i.test(fileName)) &#124;&#124; (url && /\.pdf($&#124;\?)/i.test(url)); |
| ../client/src/components/UI/MediaPreviewModal.jsx:46 | e.preventDefault(); |
| ../client/src/components/UI/MediaPreviewModal.jsx:48 | if (isDownloading) return; |
| ../client/src/components/UI/MediaPreviewModal.jsx:61 | } catch (err) { |
| ../client/src/components/UI/MediaPreviewModal.jsx:176 | style={{ padding: '6px 14px', fontSize: '0.85rem', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '6px', cursor: isDownloading ? 'wait' : 'pointer' }} |
| ../client/src/components/UI/MediaPreviewModal.jsx:178 | &lt;RiDownload2Line size={16} /&gt; {isDownloading ? 'Downloading...' : 'Download'} |
| ../client/src/components/UI/MediaPreviewModal.jsx:337 | style={{ flex: 1, padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: isDownloading ? 'wait' : 'pointer' }} |
| ../client/src/components/UI/MediaPreviewModal.jsx:339 | &lt;RiDownload2Line size={18} /&gt; {isDownloading ? 'Downloading...' : 'Download Document'} |
| ../client/src/components/UI/NotificationDrawer.jsx:42 | {notifications.length &gt; 0 && &lt;button className="btn-icon" onClick={clearNotifications} aria-label="Clear all notifications" style={{ fontSize: '0.8rem', padding: '4px 8px' }}&gt;Clear&lt;/button&gt;} |
| ../client/src/components/UI/SearchModal.jsx:22 | if (query.trim().length &gt; 1) { |
| ../client/src/components/UI/SearchModal.jsx:23 | setLoading(true); |
| ../client/src/components/UI/SearchModal.jsx:27 | } catch (err) { |
| ../client/src/components/UI/SearchModal.jsx:30 | setLoading(false); |
| ../client/src/components/UI/SearchModal.jsx:86 | {!loading && query.length &gt; 1 && results.length === 0 && ( |
| ../client/src/context/AuthContext.jsx:30 | } catch (err) { |
| ../client/src/context/AuthContext.jsx:35 | setLoading(false); |
| ../client/src/context/CallContext.jsx:56 | } catch (e) {} |
| ../client/src/context/CallContext.jsx:67 | try { pc.close(); } catch (e) {} |
| ../client/src/context/CallContext.jsx:153 | } catch (err) { |
| ../client/src/context/CallContext.jsx:191 | } catch (err) { |
| ../client/src/context/CallContext.jsx:255 | } catch (err) { |
| ../client/src/context/CallContext.jsx:294 | } catch (err) { |
| ../client/src/context/CallContext.jsx:353 | } catch (err) { |
| ../client/src/context/CallContext.jsx:387 | } catch (e) { |
| ../client/src/context/CallContext.jsx:405 | } catch (e) { |
| ../client/src/context/ChatContext.jsx:31 | if (data.length &gt; 0) { |
| ../client/src/context/ChatContext.jsx:38 | } catch (err) { |
| ../client/src/context/ChatContext.jsx:65 | } catch (err) { |
| ../client/src/context/ChatContext.jsx:216 | return remaining.length &gt; 0 ? remaining[0].id : null; |
| ../client/src/context/ChatContext.jsx:273 | } catch (err) { |
| ../client/src/context/ChatContext.jsx:283 | if (activeChannelId === channelId) setActiveChannelId(remaining.length &gt; 0 ? remaining[0].id : null); |
| ../client/src/context/ChatContext.jsx:289 | } catch (err) { |
| ../client/src/context/ChatContext.jsx:358 | catch(e) { return m; } |
| ../client/src/context/SocketContext.jsx:43 | if (err.message.includes('Authentication error')) { |
| ../client/src/services/api.js:30 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Login failed'); |
| ../client/src/services/api.js:41 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Registration failed'); |
| ../client/src/services/api.js:50 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch user profile'); |
| ../client/src/services/api.js:61 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update profile'); |
| ../client/src/services/api.js:108 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to send request'); |
| ../client/src/services/api.js:118 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to accept request'); |
| ../client/src/services/api.js:128 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to decline request'); |
| ../client/src/services/api.js:138 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to remove friend'); |
| ../client/src/services/api.js:147 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch channels'); |
| ../client/src/services/api.js:156 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch channel details'); |
| ../client/src/services/api.js:167 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update channel'); |
| ../client/src/services/api.js:178 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to create channel'); |
| ../client/src/services/api.js:189 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to add member'); |
| ../client/src/services/api.js:199 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to remove member'); |
| ../client/src/services/api.js:210 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to add admin'); |
| ../client/src/services/api.js:220 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to remove admin'); |
| ../client/src/services/api.js:251 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch messages'); |
| ../client/src/services/api.js:284 | } catch (e) { |
| ../client/src/services/api.js:289 | if (!res.ok) throw new Error(data.error &#124;&#124; 'File upload failed'); |
| ../client/src/services/api.js:301 | } catch (e) { |
| ../client/src/services/api.js:304 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to delete message'); |
| ../client/src/services/api.js:316 | } catch (e) { |
| ../client/src/services/api.js:319 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to delete channel'); |
| ../client/src/services/api.js:328 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Admin verification failed'); |
| ../client/src/services/api.js:337 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch admin overview'); |
| ../client/src/services/api.js:346 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch system health'); |
| ../client/src/services/api.js:360 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch analytics data'); |
| ../client/src/services/api.js:378 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch users'); |
| ../client/src/services/api.js:387 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch user details'); |
| ../client/src/services/api.js:398 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update user role'); |
| ../client/src/services/api.js:409 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update user account status'); |
| ../client/src/services/api.js:427 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch channels'); |
| ../client/src/services/api.js:436 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch channel details'); |
| ../client/src/services/api.js:447 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update channel archive state'); |
| ../client/src/services/api.js:458 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to delete channel'); |
| ../client/src/services/api.js:494 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch reports'); |
| ../client/src/services/api.js:503 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch report details'); |
| ../client/src/services/api.js:514 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to assign report'); |
| ../client/src/services/api.js:525 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update report status'); |
| ../client/src/services/api.js:536 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to issue warning'); |
| ../client/src/services/api.js:547 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to suspend user'); |
| ../client/src/services/api.js:558 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to restore user'); |
| ../client/src/services/api.js:569 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to restrict message'); |
| ../client/src/services/api.js:580 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to restrict channel'); |
| ../client/src/services/api.js:591 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch appeals'); |
| ../client/src/services/api.js:602 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to decide appeal'); |
| ../client/src/services/api.js:613 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to submit report'); |
| ../client/src/services/api.js:624 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to submit appeal'); |
| ../client/src/services/api.js:635 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch announcements'); |
| ../client/src/services/api.js:642 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch public settings'); |
| ../client/src/services/api.js:658 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch announcements'); |
| ../client/src/services/api.js:667 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch announcement details'); |
| ../client/src/services/api.js:678 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to create announcement'); |
| ../client/src/services/api.js:689 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update announcement'); |
| ../client/src/services/api.js:700 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update announcement status'); |
| ../client/src/services/api.js:710 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to delete announcement'); |
| ../client/src/services/api.js:719 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch platform settings'); |
| ../client/src/services/api.js:730 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to update platform settings'); |
| ../client/src/services/api.js:739 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch storage metrics'); |
| ../client/src/services/api.js:756 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch storage files'); |
| ../client/src/services/api.js:766 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to scan for orphaned media'); |
| ../client/src/services/api.js:777 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to clean up orphaned file'); |
| ../client/src/services/api.js:798 | if (!res.ok) throw new Error(data.error &#124;&#124; 'Failed to fetch audit logs'); |
| ../client/src/services/api.js:810 | if (!response.ok) throw Error(result.error &#124;&#124; 'Could not load NexChat'); |
| ../client/src/services/sound.js:57 | } catch (e) { |
| ../client/src/utils/imageOptimizer.js:54 | if (/^(?:[whcqf]_[^/]+&#124;g_[^/]+&#124;b_[^/]+&#124;r_[^/]+)/.test(potentialTransform)) { |
| ../client/src/utils/imageOptimizer.js:118 | if (/^(?:[whcqf]_[^/]+&#124;g_[^/]+)/.test(potentialTransform)) { |
| ../client/src/utils/quoteHelper.js:11 | const trimmed = content.trim(); |
| ../client/src/utils/quoteHelper.js:31 | } catch (e) { |
| ../client/src/utils/quoteHelper.js:48 | const clean = lines.slice(1).join(' ').trim(); |
| ../client/src/utils/quoteHelper.js:95 | } catch (e) { |
| ../client/src/utils/quoteHelper.js:104 | } catch (e) { |
| ../client/src/utils/quoteHelper.js:113 | if ((!content &#124;&#124; !content.trim()) && Array.isArray(media) && media.length &gt; 0) { |
| ../client/src/utils/quoteHelper.js:115 | const mime = (first.fileType &#124;&#124; first.mimeType &#124;&#124; '').toLowerCase(); |
| ../client/src/utils/quoteHelper.js:116 | const url = (first.url &#124;&#124; '').toLowerCase(); |
| ../backend/routes/auth.js:24 | if (reservedUsernames.includes(username.trim().toLowerCase())) { |
| ../backend/routes/auth.js:36 | username: username.trim(), |
| ../backend/routes/auth.js:37 | email: email.trim(), |
| ../backend/routes/auth.js:48 | } catch (err) { |
| ../backend/routes/auth.js:96 | } catch (err) { |
| ../backend/routes/auth.js:110 | } catch (err) { |
| ../backend/routes/auth.js:121 | if (typeof name !== 'string' &#124;&#124; !name.trim() &#124;&#124; name.length &gt; 60) { |
| ../backend/routes/auth.js:124 | updates.displayName = name.trim(); |
| ../backend/routes/auth.js:136 | } catch (err) { |
| ../backend/routes/auth.js:149 | } catch (err) { |
| ../backend/routes/channels.js:13 | } catch (err) { |
| ../backend/routes/channels.js:26 | if(!await social.canInvite(req.user.id,members))return res.status(403).json({error:'Only friends can be invited.'}); |
| ../backend/routes/channels.js:29 | name: name.trim().toLowerCase().replace(/\s+/g, '-'), |
| ../backend/routes/channels.js:40 | } catch (err) { |
| ../backend/routes/channels.js:53 | if(access==='request')return res.status(403).json({code:'REQUEST_REQUIRED',error:'Send a message request in Discover first.'}); |
| ../backend/routes/channels.js:54 | if(access!=='open')return res.status(403).json({error:'Direct messages unavailable.'}); |
| ../backend/routes/channels.js:61 | } catch (err) { |
| ../backend/routes/channels.js:73 | if (!channel) return res.status(404).json({ error: 'Channel not found' }); |
| ../backend/routes/channels.js:77 | if(!channel.isGroup && isMember && !await social.canUse(req.user.id,{isGroup:false,members:channel.members.map(m=&gt;String(m._id))}))return res.status(403).json({error:'Unavailable'}); |
| ../backend/routes/channels.js:102 | } catch (err) { |
| ../backend/routes/channels.js:112 | if (!chan) return res.status(404).json({ error: 'Channel not found' }); |
| ../backend/routes/channels.js:121 | if (name) updates.name = name.trim().toLowerCase().replace(/\s+/g, '-'); |
| ../backend/routes/channels.js:127 | } catch (err) { |
| ../backend/routes/channels.js:137 | if (!chan) return res.status(404).json({ error: 'Channel not found' }); |
| ../backend/routes/channels.js:142 | if(!chan.isGroup &#124;&#124; !await social.canInvite(req.user.id,[userId])) return res.status(403).json({error:'Only friends can be invited to groups.'}); |
| ../backend/routes/channels.js:150 | } catch (err) { |
| ../backend/routes/channels.js:160 | if (!chan) return res.status(404).json({ error: 'Channel not found' }); |
| ../backend/routes/channels.js:169 | if(!chan.isGroup &#124;&#124; (chan.community && chan.owner===userId))return res.status(403).json({error:'Cannot remove this member.'}); |
| ../backend/routes/channels.js:175 | } catch (err) { |
| ../backend/routes/channels.js:185 | if (!chan) return res.status(404).json({ error: 'Channel not found' }); |
| ../backend/routes/channels.js:196 | } catch (err) { |
| ../backend/routes/channels.js:206 | if (!chan) return res.status(404).json({ error: 'Channel not found' }); |
| ../backend/routes/channels.js:218 | } catch (err) { |
| ../backend/routes/channels.js:227 | if (!result) return res.status(404).json({ error: 'Channel not found' }); |
| ../backend/routes/channels.js:230 | } catch (err) { |
| ../backend/routes/friends.js:11 | } catch (err) { |
| ../backend/routes/friends.js:21 | } catch (err) { |
| ../backend/routes/friends.js:33 | } catch (err) { |
| ../backend/routes/friends.js:42 | if (!to) return res.status(400).json({ error: 'Target user ID is required' }); |
| ../backend/routes/friends.js:45 | } catch (err) { |
| ../backend/routes/friends.js:55 | } catch (err) { |
| ../backend/routes/friends.js:65 | } catch (err) { |
| ../backend/routes/friends.js:75 | } catch (err) { |
| ../backend/routes/messages.js:23 | } catch (err) { |
| ../backend/routes/messages.js:32 | if (!msg) return res.status(404).json({ error: 'Message not found' }); |
| ../backend/routes/messages.js:41 | } catch (err) { |
| ../backend/routes/messages.js:50 | if (!q &#124;&#124; q.trim().length === 0) { |
| ../backend/routes/messages.js:53 | const results = await store.searchMessages(q.trim(), channelId &#124;&#124; null, req.user.id); |
| ../backend/routes/messages.js:55 | } catch (err) { |
| ../backend/routes/messages.js:64 | if (!result) return res.status(404).json({ error: 'Message not found' }); |
| ../backend/routes/messages.js:66 | } catch (err) { |
| ../backend/routes/reports.js:38 | const reportDesc = typeof description === 'string' ? description.trim().slice(0, 1000) : ''; |
| ../backend/routes/reports.js:124 | } catch (err) { |
| ../backend/routes/reports.js:137 | if (!username &#124;&#124; !statement &#124;&#124; statement.trim().length &lt; 10) { |
| ../backend/routes/reports.js:143 | const query = { username: new RegExp(`^${username.trim()}$`, 'i') }; |
| ../backend/routes/reports.js:145 | query.email = new RegExp(`^${email.trim()}$`, 'i'); |
| ../backend/routes/reports.js:164 | statement: statement.trim().slice(0, 1500), |
| ../backend/routes/reports.js:193 | } catch (err) { |
| ../backend/routes/social.js:21 | const clean = (s, n = 60) =&gt; (typeof s === 'string' ? s.trim().slice(0, n) : ''); |
| ../backend/routes/social.js:93 | me.city.toLowerCase() === u.city.toLowerCase(), |
| ../backend/routes/social.js:147 | for (const k of prefs.slice(0, 4)) if (typeof req.body[k] === 'boolean') changes[k] = req.body[k]; |
| ../backend/routes/social.js:150 | ...new Set(req.body.interests.map((x) =&gt; clean(x, 24).toLowerCase()).filter(Boolean)), |
| ../backend/routes/social.js:151 | ].slice(0, 10); |
| ../backend/routes/social.js:167 | } catch (e) { |
| ../backend/routes/social.js:198 | if (!(await blocked(a, b))) { |
| ../backend/routes/social.js:235 | if (me.circles.length &gt;= 40) return fail(res, 'You can create up to 40 circles.'); |
| ../backend/routes/upload.js:40 | } catch (flagErr) { |
| ../backend/routes/upload.js:81 | if (error) return reject(error); |
| ../backend/routes/upload.js:107 | } catch (saveErr) { |
| ../backend/routes/upload.js:119 | } catch (err) { |
| ../backend/middleware/auth.js:56 | } catch (mErr) { |
| ../backend/middleware/auth.js:71 | } catch (err) { |
| ../backend/middleware/rateLimiter.js:29 | const clientIp = req.headers['x-forwarded-for']?.split(',')[0].trim() &#124;&#124; req.socket?.remoteAddress &#124;&#124; '127.0.0.1'; |
| ../backend/server.js:76 | } catch (err) { |
| ../backend/server.js:96 | } catch (err) { |
| ../backend/store.js:250 | if (Object.keys(updates).length &gt; 0) { |
| ../backend/store.js:254 | } catch (err) { |
| ../backend/store.js:271 | } catch (err) { |
| ../backend/store.js:279 | } catch (fallbackErr) { |
| ../backend/store.js:337 | username: { $regex: new RegExp(Array.from(String(query).slice(0,60)).map(ch =&gt; '.*+?^$()[]{}&#124;\\'.includes(ch) ? '\\' + ch : ch).join(''), 'i') } |
| ../backend/store.js:394 | if(await require('./social').blocked(req.from,req.to)) throw Error('Unavailable'); |
| ../backend/store.js:512 | if (Array.isArray(msgData.media) && msgData.media.length &gt; 0) { |
| ../backend/store.js:513 | const urls = msgData.media.map(m =&gt; m.url).filter(Boolean); |
| ../backend/store.js:514 | if (urls.length &gt; 0) { |
| ../backend/store.js:518 | ).catch(e =&gt; console.warn('MediaUploadModel link error:', e.message)); |
| ../backend/store.js:846 | } catch (err) { |
| ../backend/socket.js:25 | if(typeof ack==='function')ack({error:'This conversation is unavailable.'}); |
| ../backend/socket.js:30 | if(!social.valid(data?.toUserId)&#124;&#124;await social.blocked(userId,data.toUserId)&#124;&#124; |
| ../backend/socket.js:97 | } catch (mErr) { |
| ../backend/socket.js:104 | } catch (err) { |
| ../backend/socket.js:130 | } catch (err) { |
| ../backend/socket.js:143 | } catch (err) { |
| ../backend/socket.js:213 | } catch (err) { |
| ../backend/socket.js:247 | } catch (err) { |
| ../backend/socket.js:387 | } catch (err) { |
| ../backend/socket.js:400 | } catch (err) { |
| ../backend/socket.js:415 | } catch (err) { |
| ../backend/socket.js:427 | } catch (err) { |
| ../backend/socket.js:439 | } catch (err) { |
| ../backend/socket.js:441 | if (typeof callback === 'function') callback({ error: err.message }); |
| ../backend/socket.js:454 | } catch (err) { |
| ../backend/socket.js:456 | if (typeof callback === 'function') callback({ error: err.message }); |
| ../backend/socket.js:468 | } catch (err) { |
| ../backend/social.js:12 | const valid = (id) =&gt; typeof id === 'string' && /^[a-f0-9]{24}$/.test(id); |
| ../backend/social.js:26 | .toUpperCase(); |
| ../backend/social.js:28 | if (!/^NX-[A-Z0-9]{1,19}$/i.test(query)) return null; |
| ../backend/social.js:30 | for (const ch of query.slice(3)) n = n * 36n + BigInt(parseInt(ch, 36)); |
| ../backend/social.js:87 | if (!Array.isArray(members) &#124;&#124; members.length &gt; 250 &#124;&#124; members.some((id) =&gt; !valid(id))) return false; |
| ../backend/social.js:91 | if (targets.some((id) =&gt; !ids(me.friends).includes(id) &#124;&#124; ids(me.blocked).includes(id))) return false; |

## Field destinations

| ID | Field, validation and persistence |
| --- | --- |
| INPUT-001 | auth username → User.username. Required on submit. Remember username is optional local state. Mobile login trims. |
| INPUT-002 | Registration email → User.email. Registration only, required. Server rejects missing credentials. |
| INPUT-003 | Password → auth password. Required. No password storage through mobile remember switch. Credential representation excluded. |
| INPUT-004 | Shared profile input. Inspect upstream binding. No verified mobile route. |
| INPUT-005 | statusText → User.statusText on shared profile only. |
| INPUT-006 | Local contact list filter after GET auth/users. Not persisted. |
| INPUT-007 | Custom contact name → contact message payload. Verify serialization. |
| INPUT-008 | Custom phone/email → contact payload. No native address-book access inferred. |
| INPUT-009 | Selected user → channel members. Check membership and role before mutation. |
| INPUT-010 | Selected file(s) → multipart upload → attachment metadata. Server ceiling 50 MiB and feature gate, upload.js:19–31. |
| INPUT-011 | Trimmed content → send-message.content → Message.content. Requires content or media. Draft cleared before send, MessageInput.jsx:99–121. |
| INPUT-012 | Trimmed question → poll message. Blank disallowed. |
| INPUT-013 | Trim and filter blank options. At least two valid choices. UI caps at ten. |
| INPUT-014 | Multiple-choice flag → poll data. Verify serialization in send-message. |
| INPUT-015 | Search by username. Shared alternate friends view. |
| INPUT-016 | Channel name → Channel.name. Owner/admin access depends on selected channel. |
| INPUT-017 | Channel description → Channel.description. |
| INPUT-018 | Picked ID → Channel.members. Excludes current members via availableUsers. |
| INPUT-019 | New channel name → Channel.name. Submitting flag guards create. |
| INPUT-020 | New channel description → Channel.description. |
| INPUT-021 | Image or camera → local QR decoding → identity lookup. No DB field. |
| INPUT-022 | Selected friends → members list for circle or community. |
| INPUT-023 | Draft name → circle name (40 server clean) or Channel.name. Verify editor mode. |
| INPUT-024 | Circle status → User.circles.status, server clean to 180. |
| INPUT-025 | Temporary boolean → expiration in 24 hours or null. |
| INPUT-026 | Community description → Channel.description. Server clean to 240. |
| INPUT-027 | Public or private → Channel.community. Non-public coerced private. |
| INPUT-028 | Introduction → MessageRequest.intro, schema maximum 400. |
| INPUT-029 | Reason → report category. Options in SocialHub.jsx:427–441. |
| INPUT-030 | Report details → description. Trace reports route to ModerationReport. |
| INPUT-031 | Preference switches → social/preferences. Inspect dynamic key in SocialHub.jsx:694–718. |
| INPUT-032 | Interests → social preferences. Verify normalization via social.js:145–157. |
| INPUT-033 | Optional city → matching preference. Blank disables nearby matching. |
| INPUT-034 | Panel query → social?q. Label rewritten per mobile tab. |
| INPUT-035 | Local forward destination search. Destination used only after selection. |
| INPUT-036 | Query → messages/search/all. Results require accessible conversations. |
| INPUT-037 | Swipe card introduction → social/requests intro, MessageRequest.intro. |
| INPUT-038 | Local case-insensitive trimmed match on names, preview, introduction and shared status. |
| INPUT-039 | Image → upload URL → draft.avatar → User.avatar on save. |
| INPUT-040 | Name → displayName. Required trimmed nonempty up to 60. User.displayName. |
| INPUT-041 | Optional Status Text → User.statusText. Mobile max 160. |
| INPUT-042 | Presence → User.status. online, away, dnd, offline. Also emits update-status. |
| INPUT-043 | Username → friends search. Not persisted as a profile field. |
| INPUT-044 | Panel-specific value → local search, channel name or statusText. |
| INPUT-045 | Native username → auth username. Check login.jsx validation. |
| INPUT-046 | Native registration email → auth email. Format checked before submission. |
| INPUT-047 | Native password → auth password. Masked entry. |
| INPUT-048 | Legacy composer → send-message. Verify separately from WebView. |
| INPUT-049 | Legacy friend search → user query. |
| INPUT-050 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-051 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-052 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-053 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-054 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-055 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-056 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-057 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-058 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-059 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-060 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-061 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-062 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-063 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-064 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
| INPUT-065 | Settings switch → local update callback. Verify persistence and downstream effect separately. |
