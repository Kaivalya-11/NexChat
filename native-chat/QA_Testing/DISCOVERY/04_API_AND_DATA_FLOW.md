# API and data flow

Server declarations are source candidates, not proof of client use. API IDs count HTTP endpoints and server socket listeners once per method and pattern. Outbound events and client bindings appear below separately. The server mounts routers at ../backend/server.js:102–109. Client headers at ../client/src/services/api.js:12–21. Socket authentication at ../backend/socket.js:56–109. No requests made to the backend. Extracts include representative statements, not exhaustive schemas. Read the numbered handler for dynamic fields, status codes and indirect writes.

| API | Protocol | Operation | Pattern | Source | Auth |
| --- | --- | --- | --- | --- | --- |
| API-001 | HTTP | POST | /api/auth/register | ../backend/routes/auth.js:8 | No route guard found |
| API-002 | HTTP | POST | /api/auth/login | ../backend/routes/auth.js:54 | No route guard found |
| API-003 | HTTP | GET | /api/auth/me | ../backend/routes/auth.js:102 | Bearer |
| API-004 | HTTP | PUT | /api/auth/profile | ../backend/routes/auth.js:115 | Bearer |
| API-005 | HTTP | GET | /api/auth/presets | ../backend/routes/auth.js:141 | No route guard found |
| API-006 | HTTP | GET | /api/auth/users | ../backend/routes/auth.js:145 | Bearer |
| API-007 | HTTP | GET | /api/channels | ../backend/routes/channels.js:9 | Bearer |
| API-008 | HTTP | POST | /api/channels | ../backend/routes/channels.js:19 | Bearer |
| API-009 | HTTP | POST | /api/channels/dm | ../backend/routes/channels.js:46 | Bearer |
| API-010 | HTTP | GET | /api/channels/:id | ../backend/routes/channels.js:67 | Bearer |
| API-011 | HTTP | PUT | /api/channels/:id | ../backend/routes/channels.js:109 | Bearer |
| API-012 | HTTP | POST | /api/channels/:id/members | ../backend/routes/channels.js:133 | Bearer |
| API-013 | HTTP | DELETE | /api/channels/:id/members/:userId | ../backend/routes/channels.js:156 | Bearer |
| API-014 | HTTP | POST | /api/channels/:id/admins | ../backend/routes/channels.js:181 | Bearer |
| API-015 | HTTP | DELETE | /api/channels/:id/admins/:userId | ../backend/routes/channels.js:202 | Bearer |
| API-016 | HTTP | DELETE | /api/channels/:id | ../backend/routes/channels.js:224 | Bearer |
| API-017 | HTTP | GET | /api/friends | ../backend/routes/friends.js:7 | Bearer |
| API-018 | HTTP | GET | /api/friends/requests | ../backend/routes/friends.js:17 | Bearer |
| API-019 | HTTP | GET | /api/friends/search | ../backend/routes/friends.js:27 | Bearer |
| API-020 | HTTP | POST | /api/friends/requests | ../backend/routes/friends.js:39 | Bearer |
| API-021 | HTTP | POST | /api/friends/requests/:id/accept | ../backend/routes/friends.js:51 | Bearer |
| API-022 | HTTP | DELETE | /api/friends/requests/:id | ../backend/routes/friends.js:61 | Bearer |
| API-023 | HTTP | DELETE | /api/friends/:id | ../backend/routes/friends.js:71 | Bearer |
| API-024 | HTTP | GET | /api/messages/:channelId | ../backend/routes/messages.js:7 | Bearer |
| API-025 | HTTP | GET | /api/messages/thread/:parentId | ../backend/routes/messages.js:29 | Bearer |
| API-026 | HTTP | GET | /api/messages/search/all | ../backend/routes/messages.js:47 | Bearer |
| API-027 | HTTP | DELETE | /api/messages/:id | ../backend/routes/messages.js:61 | Bearer |
| API-028 | HTTP | POST | /api/reports | ../backend/routes/reports.js:24 | Bearer |
| API-029 | HTTP | POST | /api/reports/appeal | ../backend/routes/reports.js:134 | No route guard found |
| API-030 | HTTP | GET | /api/social/pending | ../backend/routes/social.js:43 | Bearer |
| API-031 | HTTP | GET | /api/social | ../backend/routes/social.js:46 | Bearer |
| API-032 | HTTP | PUT | /api/social/preferences | ../backend/routes/social.js:145 | Bearer |
| API-033 | HTTP | POST | /api/social/requests | ../backend/routes/social.js:159 | Bearer |
| API-034 | HTTP | POST | /api/social/requests/:id/:action | ../backend/routes/social.js:174 | Bearer |
| API-035 | HTTP | PUT | /api/social/block/:id | ../backend/routes/social.js:192 | Bearer |
| API-036 | HTTP | POST | /api/social/circles | ../backend/routes/social.js:215 | Bearer |
| API-037 | HTTP | DELETE | /api/social/circles/:id | ../backend/routes/social.js:242 | Bearer |
| API-038 | HTTP | POST | /api/social/communities | ../backend/routes/social.js:248 | Bearer |
| API-039 | HTTP | POST | /api/social/communities/:id/:action | ../backend/routes/social.js:266 | Bearer |
| API-040 | HTTP | POST | /api/upload | ../backend/routes/upload.js:25 | Bearer |
| API-041 | Socket.IO | on | join-channel | ../backend/socket.js:133 | Handshake token |
| API-042 | Socket.IO | on | leave-channel | ../backend/socket.js:147 | Handshake token |
| API-043 | Socket.IO | on | send-message | ../backend/socket.js:151 | Handshake token |
| API-044 | Socket.IO | on | vote-poll | ../backend/socket.js:220 | Handshake token |
| API-045 | Socket.IO | on | call-user | ../backend/socket.js:251 | Handshake token |
| API-046 | Socket.IO | on | accept-call | ../backend/socket.js:281 | Handshake token |
| API-047 | Socket.IO | on | reject-call | ../backend/socket.js:308 | Handshake token |
| API-048 | Socket.IO | on | end-call | ../backend/socket.js:325 | Handshake token |
| API-049 | Socket.IO | on | webrtc-signal | ../backend/socket.js:340 | Handshake token |
| API-050 | Socket.IO | on | call-toggle-media | ../backend/socket.js:353 | Handshake token |
| API-051 | Socket.IO | on | typing-start | ../backend/socket.js:361 | Handshake token |
| API-052 | Socket.IO | on | typing-stop | ../backend/socket.js:369 | Handshake token |
| API-053 | Socket.IO | on | toggle-reaction | ../backend/socket.js:376 | Handshake token |
| API-054 | Socket.IO | on | mark-read | ../backend/socket.js:391 | Handshake token |
| API-055 | Socket.IO | on | mark-delivered | ../backend/socket.js:404 | Handshake token |
| API-056 | Socket.IO | on | mark-channel-delivered | ../backend/socket.js:419 | Handshake token |
| API-057 | Socket.IO | on | delete-message | ../backend/socket.js:431 | Handshake token |
| API-058 | Socket.IO | on | delete-channel | ../backend/socket.js:444 | Handshake token |
| API-059 | Socket.IO | on | channel-updated | ../backend/socket.js:459 | Handshake token |
| API-060 | Socket.IO | on | update-status | ../backend/socket.js:463 | Handshake token |
| API-061 | Socket.IO | on | disconnect | ../backend/socket.js:472 | Handshake token |

## Request, response and persistence evidence

### API-001 POST /api/auth/register

| Aspect | Line and source expression |
| --- | --- |
| Input | 16 const { username, email, password, avatar, statusText } = req.body; |
| Responses and errors | 13 return res.status(403).json({ error: 'New user registration is currently disabled by administrator.' }); / 18 return res.status(400).json({ error: 'Username, email and password are required' }); / 25 return res.status(400).json({ error: 'Username is already taken or reserved' }); / 30 return res.status(400).json({ error: 'Username is already taken' }); / 47 res.status(201).json({ user: userWithoutPassword, token }); / 50 res.status(500).json({ error: 'Server error registering user' }); |
| Guard and recovery | 12 if (registrationEnabled === false) { / 17 if (!username &#124;&#124; !email &#124;&#124; !password) { / 23 if (process.env.ENABLE_ADMIN_ACCOUNTS === 'true') reservedUsernames.push((process.env.ADMIN_USERNAME &#124;&#124; 'Kaivalya').toLowerCase()); / 24 if (reservedUsernames.includes(username.trim().toLowerCase())) { / 29 if (existing) { / 36 username: username.trim(), / 37 email: email.trim(), / 48 } catch (err) { |
| Service calls or changes | 11 const registrationEnabled = await store.getPlatformSetting('allowRegistration', true); / 28 const existing = await store.findUserByUsername(username); / 33 const hashedPassword = await bcrypt.hash(password, 10); / 35 const user = await store.createUser({ / 39 avatar: avatar &#124;&#124; store.PRESET_AVATARS[0], |

### API-002 POST /api/auth/login

| Aspect | Line and source expression |
| --- | --- |
| Input | 56 const { username, password } = req.body; |
| Responses and errors | 58 return res.status(400).json({ error: 'Username and password are required' }); / 63 return res.status(401).json({ error: 'Invalid username or password' }); / 68 return res.status(401).json({ error: 'Invalid username or password' }); / 76 return res.status(503).json({ / 84 return res.status(403).json({ / 90 return res.status(403).json({ error: 'This account has been deactivated' }); / 95 res.json({ user: userWithoutPassword, token }); / 98 res.status(500).json({ error: 'Server error logging in' }); |
| Guard and recovery | 57 if (!username &#124;&#124; !password) { / 62 if (!user) { / 67 if (!isMatch) { / 73 if (maintenance?.enabled) { / 75 if (!isAdminOrMod) { / 83 if (user.isSuspended) { / 89 if (user.isDeactivated) { / 96 } catch (err) { |
| Service calls or changes | 61 const user = await store.findUserByUsername(username); / 66 const isMatch = await bcrypt.compare(password, user.password); / 72 const maintenance = await store.getPlatformSetting('maintenanceMode', { enabled: false, message: '' }); / 74 const isAdminOrMod = store.accountRole(user) !== 'user'; |

### API-003 GET /api/auth/me

| Aspect | Line and source expression |
| --- | --- |
| Input | No explicit fields found |
| Responses and errors | 106 return res.status(404).json({ error: 'User not found' }); / 109 res.json(userWithoutPassword); / 111 res.status(500).json({ error: 'Server error' }); |
| Guard and recovery | 105 if (!user) { / 110 } catch (err) { |
| Service calls or changes | 104 const user = await store.findUserById(req.user.id); |

### API-004 PUT /api/auth/profile

| Aspect | Line and source expression |
| --- | --- |
| Input | 117 const { avatar, statusText, status } = req.body; / 119 if (req.body.displayName !== undefined) { / 120 const name = req.body.displayName; |
| Responses and errors | 122 return res.status(400).json({ error: 'Enter a name of up to 60 characters.' }); / 132 return res.status(404).json({ error: 'User not found' }); / 135 res.json(userWithoutPassword); / 137 res.status(500).json({ error: 'Failed to update profile' }); |
| Guard and recovery | 119 if (req.body.displayName !== undefined) { / 121 if (typeof name !== 'string' &#124;&#124; !name.trim() &#124;&#124; name.length &gt; 60) { / 124 updates.displayName = name.trim(); / 126 if (avatar !== undefined) updates.avatar = avatar; / 127 if (statusText !== undefined) updates.statusText = statusText; / 128 if (status !== undefined) updates.status = status; / 131 if (!updatedUser) { / 136 } catch (err) { |
| Service calls or changes | 130 const updatedUser = await store.updateUser(req.user.id, updates); |

### API-005 GET /api/auth/presets

| Aspect | Line and source expression |
| --- | --- |
| Input | No explicit fields found |
| Responses and errors | 142 res.json({ avatars: store.PRESET_AVATARS }); |
| Guard and recovery |  |
| Service calls or changes | 142 res.json({ avatars: store.PRESET_AVATARS }); |

### API-006 GET /api/auth/users

| Aspect | Line and source expression |
| --- | --- |
| Input | No explicit fields found |
| Responses and errors | 148 res.json(users); / 150 res.status(500).json({ error: 'Failed to fetch users' }); |
| Guard and recovery | 149 } catch (err) { |
| Service calls or changes | 147 const users = await store.getAllUsers(req.user.id); |

### API-007 GET /api/channels

| Aspect | Line and source expression |
| --- | --- |
| Input | 12 res.json(req.query.previews === '1' ? await store.withPreviews(channels, String(req.user.id)) : channels); |
| Responses and errors | 12 res.json(req.query.previews === '1' ? await store.withPreviews(channels, String(req.user.id)) : channels); / 14 res.status(500).json({ error: 'Failed to fetch channels' }); |
| Guard and recovery | 13 } catch (err) { |
| Service calls or changes | 11 const channels = await store.getChannelsForUser(req.user.id); / 12 res.json(req.query.previews === '1' ? await store.withPreviews(channels, String(req.user.id)) : channels); |

### API-008 POST /api/channels

| Aspect | Line and source expression |
| --- | --- |
| Input | 21 const { name, description, members = [] } = req.body; |
| Responses and errors | 23 return res.status(400).json({ error: 'Channel name is required' }); / 26 if(!await social.canInvite(req.user.id,members))return res.status(403).json({error:'Only friends can be invited.'}); / 39 res.status(201).json(newChan); / 41 res.status(500).json({ error: 'Failed to create channel' }); |
| Guard and recovery | 22 if (!name) { / 26 if(!await social.canInvite(req.user.id,members))return res.status(403).json({error:'Only friends can be invited.'}); / 29 name: name.trim().toLowerCase().replace(/\s+/g, '-'), / 40 } catch (err) { |
| Service calls or changes | 26 if(!await social.canInvite(req.user.id,members))return res.status(403).json({error:'Only friends can be invited.'}); / 28 const newChan = await store.createChannel({ |

### API-009 POST /api/channels/dm

| Aspect | Line and source expression |
| --- | --- |
| Input | 48 const { targetUserId } = req.body; |
| Responses and errors | 50 return res.status(400).json({ error: 'Target user ID is required' }); / 53 if(access==='request')return res.status(403).json({code:'REQUEST_REQUIRED',error:'Send a message request in Discover first.'}); / 54 if(access!=='open')return res.status(403).json({error:'Direct messages unavailable.'}); / 57 return res.status(400).json({ error: 'Cannot create DM with yourself' }); / 60 res.json(dm); / 62 res.status(500).json({ error: 'Failed to open DM channel' }); |
| Guard and recovery | 49 if (!targetUserId) { / 53 if(access==='request')return res.status(403).json({code:'REQUEST_REQUIRED',error:'Send a message request in Discover first.'}); / 54 if(access!=='open')return res.status(403).json({error:'Direct messages unavailable.'}); / 56 if (!dm) { / 61 } catch (err) { |
| Service calls or changes | 52 const access=await social.direct(req.user.id,targetUserId); / 55 const dm = await store.getOrCreateDM(req.user.id, targetUserId); |

### API-010 GET /api/channels/:id

| Aspect | Line and source expression |
| --- | --- |
| Input | 69 const channel = await store.ChannelModel.findById(req.params.id) |
| Responses and errors | 73 if (!channel) return res.status(404).json({ error: 'Channel not found' }); / 77 if(!channel.isGroup && isMember && !await social.canUse(req.user.id,{isGroup:false,members:channel.members.map(m=&gt;String(m._id))}))return res.status(40… / 79 return res.status(403).json({ error: 'Access denied: You are not a member of this channel' }); / 82 res.json({ / 104 res.status(500).json({ error: 'Failed to retrieve channel details' }); |
| Guard and recovery | 73 if (!channel) return res.status(404).json({ error: 'Channel not found' }); / 77 if(!channel.isGroup && isMember && !await social.canUse(req.user.id,{isGroup:false,members:channel.members.map(m=&gt;String(m._id))}))return res.status(40… / 78 if (!isMember && !isSysAdmin) { / 102 } catch (err) { |
| Service calls or changes | 69 const channel = await store.ChannelModel.findById(req.params.id) / 77 if(!channel.isGroup && isMember && !await social.canUse(req.user.id,{isGroup:false,members:channel.members.map(m=&gt;String(m._id))}))return res.status(40… / 93 role: store.accountRole(m), / 94 isAdmin: store.accountRole(m) === 'admin' |

### API-011 PUT /api/channels/:id

| Aspect | Line and source expression |
| --- | --- |
| Input | 111 const chan = await store.ChannelModel.findById(req.params.id); / 119 const { name, description, avatar } = req.body; / 125 const updated = await store.updateChannel(req.params.id, updates); |
| Responses and errors | 112 if (!chan) return res.status(404).json({ error: 'Channel not found' }); / 116 return res.status(403).json({ error: 'Only channel admins can edit details' }); / 126 res.json(updated); / 128 res.status(500).json({ error: 'Failed to update channel' }); |
| Guard and recovery | 112 if (!chan) return res.status(404).json({ error: 'Channel not found' }); / 115 if (!isChannelAdmin && !isSysAdmin) { / 121 if (name) updates.name = name.trim().toLowerCase().replace(/\s+/g, '-'); / 122 if (description !== undefined) updates.description = description; / 123 if (avatar !== undefined) updates.avatar = avatar; / 127 } catch (err) { |
| Service calls or changes | 111 const chan = await store.ChannelModel.findById(req.params.id); / 125 const updated = await store.updateChannel(req.params.id, updates); |

### API-012 POST /api/channels/:id/members

| Aspect | Line and source expression |
| --- | --- |
| Input | 135 const { userId } = req.body; / 136 const chan = await store.getChannelById(req.params.id); / 145 const updated = await store.updateChannel(req.params.id, { members: updatedMembers }); |
| Responses and errors | 137 if (!chan) return res.status(404).json({ error: 'Channel not found' }); / 139 return res.status(403).json({ error: 'Only channel admins can add members' }); / 142 if(!chan.isGroup &#124;&#124; !await social.canInvite(req.user.id,[userId])) return res.status(403).json({error:'Only friends can be invited to groups.'})… / 147 return res.json(updated); / 149 res.json(chan); / 151 res.status(500).json({ error: 'Failed to add member' }); |
| Guard and recovery | 137 if (!chan) return res.status(404).json({ error: 'Channel not found' }); / 138 if (!chan.admins.includes(req.user.id)) { / 142 if(!chan.isGroup &#124;&#124; !await social.canInvite(req.user.id,[userId])) return res.status(403).json({error:'Only friends can be invited to groups.'})… / 143 if (!chan.members.includes(userId)) { / 150 } catch (err) { |
| Service calls or changes | 136 const chan = await store.getChannelById(req.params.id); / 142 if(!chan.isGroup &#124;&#124; !await social.canInvite(req.user.id,[userId])) return res.status(403).json({error:'Only friends can be invited to groups.'})… / 145 const updated = await store.updateChannel(req.params.id, { members: updatedMembers }); |

### API-013 DELETE /api/channels/:id/members/:userId

| Aspect | Line and source expression |
| --- | --- |
| Input | 158 const { id, userId } = req.params; |
| Responses and errors | 160 if (!chan) return res.status(404).json({ error: 'Channel not found' }); / 166 return res.status(403).json({ error: 'Permission denied to remove member' }); / 169 if(!chan.isGroup &#124;&#124; (chan.community && chan.owner===userId))return res.status(403).json({error:'Cannot remove this member.'}); / 174 res.json(updated); / 176 res.status(500).json({ error: 'Failed to remove member' }); |
| Guard and recovery | 160 if (!chan) return res.status(404).json({ error: 'Channel not found' }); / 165 if (!isSelfLeave && !isAdmin) { / 169 if(!chan.isGroup &#124;&#124; (chan.community && chan.owner===userId))return res.status(403).json({error:'Cannot remove this member.'}); / 175 } catch (err) { |
| Service calls or changes | 156 router.delete('/:id/members/:userId', authMiddleware, async (req, res) =&gt; { / 159 const chan = await store.getChannelById(id); / 172 const updated = await store.updateChannel(id, { members: updatedMembers, admins: updatedAdmins }); |

### API-014 POST /api/channels/:id/admins

| Aspect | Line and source expression |
| --- | --- |
| Input | 183 const { userId } = req.body; / 184 const chan = await store.getChannelById(req.params.id); / 192 const updated = await store.updateChannel(req.params.id, { admins: updatedAdmins }); |
| Responses and errors | 185 if (!chan) return res.status(404).json({ error: 'Channel not found' }); / 187 return res.status(403).json({ error: 'Only channel admins/owner can manage admins' }); / 193 return res.json(updated); / 195 res.json(chan); / 197 res.status(500).json({ error: 'Failed to add admin' }); |
| Guard and recovery | 185 if (!chan) return res.status(404).json({ error: 'Channel not found' }); / 186 if (!chan.admins.includes(req.user.id) && chan.owner !== req.user.id) { / 190 if (!chan.admins.includes(userId)) { / 196 } catch (err) { |
| Service calls or changes | 184 const chan = await store.getChannelById(req.params.id); / 192 const updated = await store.updateChannel(req.params.id, { admins: updatedAdmins }); |

### API-015 DELETE /api/channels/:id/admins/:userId

| Aspect | Line and source expression |
| --- | --- |
| Input | 204 const { id, userId } = req.params; |
| Responses and errors | 206 if (!chan) return res.status(404).json({ error: 'Channel not found' }); / 208 return res.status(403).json({ error: 'Only channel admins/owner can manage admins' }); / 212 return res.status(400).json({ error: 'Cannot remove owner as admin' }); / 217 res.json(updated); / 219 res.status(500).json({ error: 'Failed to remove admin' }); |
| Guard and recovery | 206 if (!chan) return res.status(404).json({ error: 'Channel not found' }); / 207 if (!chan.admins.includes(req.user.id) && chan.owner !== req.user.id) { / 211 if (chan.owner === userId) { / 218 } catch (err) { |
| Service calls or changes | 202 router.delete('/:id/admins/:userId', authMiddleware, async (req, res) =&gt; { / 205 const chan = await store.getChannelById(id); / 216 const updated = await store.updateChannel(id, { admins: updatedAdmins }); |

### API-016 DELETE /api/channels/:id

| Aspect | Line and source expression |
| --- | --- |
| Input | 226 const result = await store.deleteChannel(req.params.id, req.user.id); / 228 if(result.action==='left')syncRoom([req.user.id],req.params.id,false); |
| Responses and errors | 227 if (!result) return res.status(404).json({ error: 'Channel not found' }); / 229 res.json(result); / 231 res.status(403).json({ error: err.message &#124;&#124; 'Failed to delete channel' }); |
| Guard and recovery | 227 if (!result) return res.status(404).json({ error: 'Channel not found' }); / 228 if(result.action==='left')syncRoom([req.user.id],req.params.id,false); / 230 } catch (err) { |
| Service calls or changes | 224 router.delete('/:id', authMiddleware, async (req, res) =&gt; { / 226 const result = await store.deleteChannel(req.params.id, req.user.id); |

### API-017 GET /api/friends

| Aspect | Line and source expression |
| --- | --- |
| Input | No explicit fields found |
| Responses and errors | 10 res.json(friends); / 12 res.status(500).json({ error: 'Failed to fetch friends' }); |
| Guard and recovery | 11 } catch (err) { |
| Service calls or changes | 9 const friends = await store.getFriends(req.user.id); |

### API-018 GET /api/friends/requests

| Aspect | Line and source expression |
| --- | --- |
| Input | No explicit fields found |
| Responses and errors | 20 res.json(requests); / 22 res.status(500).json({ error: 'Failed to fetch friend requests' }); |
| Guard and recovery | 21 } catch (err) { |
| Service calls or changes | 19 const requests = await store.getFriendRequests(req.user.id); |

### API-019 GET /api/friends/search

| Aspect | Line and source expression |
| --- | --- |
| Input | 29 const { q } = req.query; |
| Responses and errors | 30 if (!q) return res.json([]); / 32 res.json(users); / 34 res.status(500).json({ error: 'Failed to search users' }); |
| Guard and recovery | 30 if (!q) return res.json([]); / 33 } catch (err) { |
| Service calls or changes | 31 const users = await store.searchUsers(q, req.user.id); |

### API-020 POST /api/friends/requests

| Aspect | Line and source expression |
| --- | --- |
| Input | 41 const { to } = req.body; |
| Responses and errors | 42 if (!to) return res.status(400).json({ error: 'Target user ID is required' }); / 44 res.status(201).json(request); / 46 res.status(400).json({ error: err.message }); |
| Guard and recovery | 42 if (!to) return res.status(400).json({ error: 'Target user ID is required' }); / 45 } catch (err) { |
| Service calls or changes | 43 const request = await store.sendFriendRequest(req.user.id, to); |

### API-021 POST /api/friends/requests/:id/accept

| Aspect | Line and source expression |
| --- | --- |
| Input | 53 await store.acceptFriendRequest(req.params.id, req.user.id); |
| Responses and errors | 54 res.json({ success: true }); / 56 res.status(400).json({ error: err.message }); |
| Guard and recovery | 55 } catch (err) { |
| Service calls or changes | 53 await store.acceptFriendRequest(req.params.id, req.user.id); |

### API-022 DELETE /api/friends/requests/:id

| Aspect | Line and source expression |
| --- | --- |
| Input | 63 await store.declineFriendRequest(req.params.id, req.user.id); |
| Responses and errors | 64 res.json({ success: true }); / 66 res.status(400).json({ error: err.message }); |
| Guard and recovery | 65 } catch (err) { |
| Service calls or changes | 61 router.delete('/requests/:id', authMiddleware, async (req, res) =&gt; { / 63 await store.declineFriendRequest(req.params.id, req.user.id); |

### API-023 DELETE /api/friends/:id

| Aspect | Line and source expression |
| --- | --- |
| Input | 73 await store.removeFriend(req.user.id, req.params.id); |
| Responses and errors | 74 res.json({ success: true }); / 76 res.status(400).json({ error: err.message }); |
| Guard and recovery | 75 } catch (err) { |
| Service calls or changes | 71 router.delete('/:id', authMiddleware, async (req, res) =&gt; { / 73 await store.removeFriend(req.user.id, req.params.id); |

### API-024 GET /api/messages/:channelId

| Aspect | Line and source expression |
| --- | --- |
| Input | 9 const { channelId } = req.params; / 10 const { before, limit } = req.query; |
| Responses and errors | 15 return res.status(403).json({ error: 'Access denied to this channel' }); / 22 res.json(messages); / 24 res.status(500).json({ error: 'Failed to fetch messages' }); |
| Guard and recovery | 14 if (!await require('../social').canUse(req.user.id,chan)) { / 23 } catch (err) { |
| Service calls or changes | 13 const chan = await store.getChannelById(channelId); / 14 if (!await require('../social').canUse(req.user.id,chan)) { / 18 const messages = await store.getMessages(channelId, { |

### API-025 GET /api/messages/thread/:parentId

| Aspect | Line and source expression |
| --- | --- |
| Input | 31 const msg = await store.getMessageById(req.params.parentId); / 39 const replies = await store.getThreadReplies(req.params.parentId); |
| Responses and errors | 32 if (!msg) return res.status(404).json({ error: 'Message not found' }); / 36 return res.status(403).json({ error: 'Access denied to this thread' }); / 40 res.json(replies); / 42 res.status(500).json({ error: 'Failed to fetch thread replies' }); |
| Guard and recovery | 32 if (!msg) return res.status(404).json({ error: 'Message not found' }); / 35 if (!await require('../social').canUse(req.user.id,chan)) { / 41 } catch (err) { |
| Service calls or changes | 31 const msg = await store.getMessageById(req.params.parentId); / 34 const chan = await store.getChannelById(msg.channelId); / 35 if (!await require('../social').canUse(req.user.id,chan)) { / 39 const replies = await store.getThreadReplies(req.params.parentId); |

### API-026 GET /api/messages/search/all

| Aspect | Line and source expression |
| --- | --- |
| Input | 49 const { q, channelId } = req.query; |
| Responses and errors | 51 return res.json([]); / 54 res.json(results); / 56 res.status(500).json({ error: 'Search failed' }); |
| Guard and recovery | 50 if (!q &#124;&#124; q.trim().length === 0) { / 53 const results = await store.searchMessages(q.trim(), channelId &#124;&#124; null, req.user.id); / 55 } catch (err) { |
| Service calls or changes | 53 const results = await store.searchMessages(q.trim(), channelId &#124;&#124; null, req.user.id); |

### API-027 DELETE /api/messages/:id

| Aspect | Line and source expression |
| --- | --- |
| Input | 63 const result = await store.deleteMessage(req.params.id, req.user.id); |
| Responses and errors | 64 if (!result) return res.status(404).json({ error: 'Message not found' }); / 65 res.json(result); / 67 res.status(403).json({ error: err.message &#124;&#124; 'Failed to delete message' }); |
| Guard and recovery | 64 if (!result) return res.status(404).json({ error: 'Message not found' }); / 66 } catch (err) { |
| Service calls or changes | 61 router.delete('/:id', authMiddleware, async (req, res) =&gt; { / 63 const result = await store.deleteMessage(req.params.id, req.user.id); |

### API-028 POST /api/reports

| Aspect | Line and source expression |
| --- | --- |
| Input | 27 const { targetType, targetId, category, description } = req.body; |
| Responses and errors | 30 return res.status(400).json({ error: "Invalid targetType. Must be 'user', 'message', or 'channel'" }); / 34 return res.status(400).json({ error: 'Invalid targetId format' }); / 47 return res.status(400).json({ error: 'You cannot report your own account' }); / 51 return res.status(404).json({ error: 'Target user not found' }); / 61 return res.status(404).json({ error: 'Target message not found' }); / 65 return res.status(400).json({ error: 'You cannot report your own message' }); / 79 return res.status(404).json({ error: 'Target channel not found' }); / 101 return res.status(409).json({ / 119 res.status(201).json({ / 126 res.status(500).json({ error: 'Failed to submit report' }); |
| Guard and recovery | 29 if (!targetType &#124;&#124; !['user', 'message', 'channel'].includes(targetType)) { / 33 if (!targetId &#124;&#124; !mongoose.Types.ObjectId.isValid(targetId)) { / 38 const reportDesc = typeof description === 'string' ? description.trim().slice(0, 1000) : ''; / 45 if (targetType === 'user') { / 46 if (targetId.toString() === reporterId.toString()) { / 50 if (!targetUser) { / 58 } else if (targetType === 'message') { / 60 if (!targetMsg) { / 64 if (senderId && senderId.toString() === reporterId.toString()) { / 76 } else if (targetType === 'channel') { / 78 if (!targetChan) { / 100 if (existing) { / 124 } catch (err) { |
| Service calls or changes | 49 const targetUser = await UserModel.findById(targetId); / 59 const targetMsg = await MessageModel.findById(targetId).populate('sender', 'username'); / 77 const targetChan = await ChannelModel.findById(targetId); / 90 const existing = await ModerationReportModel.findOne({ / 106 const report = await ModerationReportModel.create({ |

### API-029 POST /api/reports/appeal

| Aspect | Line and source expression |
| --- | --- |
| Input | 136 const { username, email, statement } = req.body; |
| Responses and errors | 138 return res.status(400).json({ / 150 return res.status(404).json({ error: 'User account not found' }); / 154 return res.status(400).json({ error: 'This account is not currently suspended' }); / 160 return res.status(409).json({ error: 'You already have a pending appeal under review' }); / 189 res.json({ / 195 res.status(500).json({ error: 'Failed to submit appeal' }); |
| Guard and recovery | 137 if (!username &#124;&#124; !statement &#124;&#124; statement.trim().length &lt; 10) { / 143 const query = { username: new RegExp(`^${username.trim()}$`, 'i') }; / 144 if (email) { / 145 query.email = new RegExp(`^${email.trim()}$`, 'i'); / 149 if (!user) { / 153 if (!user.isSuspended) { / 159 if (hasPending) { / 164 statement: statement.trim().slice(0, 1500), / 193 } catch (err) { |
| Service calls or changes | 148 const user = await UserModel.findOne(query); / 170 await user.save(); / 173 await ModerationReportModel.updateMany( / 178 await AuditLogModel.create({ |

### API-030 GET /api/social/pending

| Aspect | Line and source expression |
| --- | --- |
| Input | No explicit fields found |
| Responses and errors | 44 res.json({ count: await Request.countDocuments({ to: req.user.id }) }); |
| Guard and recovery |  |
| Service calls or changes | 44 res.json({ count: await Request.countDocuments({ to: req.user.id }) }); |

### API-031 GET /api/social

| Aspect | Line and source expression |
| --- | --- |
| Input | 51 const query = clean(req.query.q).replace(/^@/, ''); |
| Responses and errors | 114 res.json({ |
| Guard and recovery | 54 if (exact) filter._id.$eq = exact; / 57 if (query) filter.username = { $regex: query.replace(/[.*+?^$()&#124;[\]\\]/g, '\\$&'), $options: 'i' }; |
| Service calls or changes | 48 me = await User.findById(a); / 49 const omit = await hidden(a); / 59 const [people, contacts, blockedList, inbox, connections, rooms, myRooms, shared, dms] = await Promise.all([ |

### API-032 PUT /api/social/preferences

| Aspect | Line and source expression |
| --- | --- |
| Input | 147 for (const k of prefs.slice(0, 4)) if (typeof req.body[k] === 'boolean') changes[k] = req.body[k]; / 148 if (Array.isArray(req.body.interests)) / 150 ...new Set(req.body.interests.map((x) =&gt; clean(x, 24).toLowerCase()).filter(Boolean)), / 152 if (typeof req.body.city === 'string') { / 153 changes.city = clean(req.body.city, 50); |
| Responses and errors | 157 res.json(preferences(me)); |
| Guard and recovery | 147 for (const k of prefs.slice(0, 4)) if (typeof req.body[k] === 'boolean') changes[k] = req.body[k]; / 148 if (Array.isArray(req.body.interests)) / 151 ].slice(0, 10); / 152 if (typeof req.body.city === 'string') { |
| Service calls or changes | 156 const me = await User.findByIdAndUpdate(req.user.id, { $set: changes }, { returnDocument: 'after' }); |

### API-033 POST /api/social/requests

| Aspect | Line and source expression |
| --- | --- |
| Input | 161 b = req.body.to, / 162 intro = clean(req.body.intro, 400); |
| Responses and errors | 163 if (!intro &#124;&#124; !valid(b)) return fail(res, 'Write a short introduction.'); / 164 if ((await direct(a, b)) !== 'request') return fail(res, 'Message requests are unavailable.', 403); / 168 if (e.code === 11000) return fail(res, 'A request is already pending.', 409); / 172 res.status(201).json({ ok: true }); |
| Guard and recovery | 163 if (!intro &#124;&#124; !valid(b)) return fail(res, 'Write a short introduction.'); / 164 if ((await direct(a, b)) !== 'request') return fail(res, 'Message requests are unavailable.', 403); / 167 } catch (e) { / 168 if (e.code === 11000) return fail(res, 'A request is already pending.', 409); |
| Service calls or changes | 164 if ((await direct(a, b)) !== 'request') return fail(res, 'Message requests are unavailable.', 403); / 166 await Request.create({ pair: key(a, b), from: a, to: b, intro }); |

### API-034 POST /api/social/requests/:id/:action

| Aspect | Line and source expression |
| --- | --- |
| Input | 175 const { id, action } = req.params, |
| Responses and errors | 177 if (!valid(id) &#124;&#124; !['accept', 'decline', 'cancel'].includes(action)) return fail(res); / 179 if (!r) return fail(res, 'Request not found.', 404); / 181 if (action === 'accept' && !(await contact(a, b))) return fail(res, 'Unavailable', 403); / 182 if (!(await Request.findOneAndDelete({ _id: id }))) return fail(res, 'Request already resolved.', 409); / 190 res.json({ channelId: channel?.id }); |
| Guard and recovery | 177 if (!valid(id) &#124;&#124; !['accept', 'decline', 'cancel'].includes(action)) return fail(res); / 179 if (!r) return fail(res, 'Request not found.', 404); / 181 if (action === 'accept' && !(await contact(a, b))) return fail(res, 'Unavailable', 403); / 182 if (!(await Request.findOneAndDelete({ _id: id }))) return fail(res, 'Request already resolved.', 409); / 184 if (action === 'accept') { |
| Service calls or changes | 178 const r = await Request.findOne({ _id: id, [action === 'cancel' ? 'from' : 'to']: a }); / 181 if (action === 'accept' && !(await contact(a, b))) return fail(res, 'Unavailable', 403); / 182 if (!(await Request.findOneAndDelete({ _id: id }))) return fail(res, 'Request already resolved.', 409); / 185 channel = await store.getOrCreateDM(b, a); / 186 await store.createMessage({ channelId: channel.id, sender: b, content: r.intro }); |

### API-035 PUT /api/social/block/:id

| Aspect | Line and source expression |
| --- | --- |
| Input | 194 b = req.params.id; / 196 if (req.body.block === false) { |
| Responses and errors | 195 if (!valid(b) &#124;&#124; a === b &#124;&#124; !(await User.exists({ _id: b }))) return fail(res); / 213 res.json({ ok: true }); |
| Guard and recovery | 195 if (!valid(b) &#124;&#124; a === b &#124;&#124; !(await User.exists({ _id: b }))) return fail(res); / 196 if (req.body.block === false) { / 198 if (!(await blocked(a, b))) { |
| Service calls or changes | 195 if (!valid(b) &#124;&#124; a === b &#124;&#124; !(await User.exists({ _id: b }))) return fail(res); / 197 await User.findByIdAndUpdate(a, { $pull: { blocked: b } }); / 198 if (!(await blocked(a, b))) { / 199 const conversations = await Channel.find({ isGroup: false, members: { $all: [a, b] } }).select('_id'); / 203 await User.findByIdAndUpdate(a, { $addToSet: { blocked: b } }); / 204 const conversations = await Channel.find({ isGroup: false, members: { $all: [a, b] } }).select('_id'); / 206 await Promise.all([ / 207 store.removeFriend(a, b), / 208 Request.deleteMany(pairFilter(a, b)), / 209 Friend.deleteMany(pairFilter(a, b)), |

### API-036 POST /api/social/circles

| Aspect | Line and source expression |
| --- | --- |
| Input | 217 { id, members } = req.body, / 218 name = clean(req.body.name, 40); / 225 expires: req.body.temporary ? new Date(Date.now() + 86400000) : null, / 227 status: clean(req.body.status, 180), |
| Responses and errors | 220 return fail(res, 'Select current friends only.'); / 231 if (!circle) return fail(res, 'Circle not found.', 404); / 235 if (me.circles.length &gt;= 40) return fail(res, 'You can create up to 40 circles.'); / 240 res.json({ ok: true }); |
| Guard and recovery | 219 if (!name &#124;&#124; !Array.isArray(members) &#124;&#124; members.includes(a) &#124;&#124; !(await canInvite(a, members))) / 229 if (id) { / 230 const circle = valid(id) && me.circles.id(id); / 231 if (!circle) return fail(res, 'Circle not found.', 404); / 235 if (me.circles.length &gt;= 40) return fail(res, 'You can create up to 40 circles.'); |
| Service calls or changes | 219 if (!name &#124;&#124; !Array.isArray(members) &#124;&#124; members.includes(a) &#124;&#124; !(await canInvite(a, members))) / 221 const me = await User.findById(a); / 238 await me.save(); |

### API-037 DELETE /api/social/circles/:id

| Aspect | Line and source expression |
| --- | --- |
| Input | 243 if (!valid(req.params.id)) return fail(res); / 244 const before = await User.findByIdAndUpdate(req.user.id, { $pull: { circles: { _id: req.params.id } } }); / 245 signal(before.circles.id(req.params.id)?.members &#124;&#124; []); |
| Responses and errors | 243 if (!valid(req.params.id)) return fail(res); / 246 res.json({ ok: true }); |
| Guard and recovery | 243 if (!valid(req.params.id)) return fail(res); |
| Service calls or changes | 242 router.delete('/circles/:id', async (req, res) =&gt; { / 244 const before = await User.findByIdAndUpdate(req.user.id, { $pull: { circles: { _id: req.params.id } } }); |

### API-038 POST /api/social/communities

| Aspect | Line and source expression |
| --- | --- |
| Input | 250 name = clean(req.body.name, 60), / 251 members = req.body.members &#124;&#124; []; / 255 description: clean(req.body.description, 240), / 256 community: req.body.visibility === 'public' ? 'public' : 'private', |
| Responses and errors | 252 if (!name &#124;&#124; !(await canInvite(a, members))) return fail(res, 'Enter a name and invite only your friends.'); / 264 res.status(201).json(room(c)); |
| Guard and recovery | 252 if (!name &#124;&#124; !(await canInvite(a, members))) return fail(res, 'Enter a name and invite only your friends.'); |
| Service calls or changes | 252 if (!name &#124;&#124; !(await canInvite(a, members))) return fail(res, 'Enter a name and invite only your friends.'); / 253 const c = await Channel.create({ |

### API-039 POST /api/social/communities/:id/:action

| Aspect | Line and source expression |
| --- | --- |
| Input | 268 { id, action } = req.params; |
| Responses and errors | 269 if (!valid(id) &#124;&#124; !['join', 'leave'].includes(action)) return fail(res); / 284 if (!c) return fail(res, 'You cannot join or leave this community.', 403); / 287 res.json(room(c)); / 291 res.status(500).json({ error: 'Could not update NexChat. Try again.' }); |
| Guard and recovery | 269 if (!valid(id) &#124;&#124; !['join', 'leave'].includes(action)) return fail(res); / 284 if (!c) return fail(res, 'You cannot join or leave this community.', 403); |
| Service calls or changes | 274 owner: { $nin: await hidden(a) }, / 279 const c = await Channel.findOneAndUpdate( |

### API-040 POST /api/upload

| Aspect | Line and source expression |
| --- | --- |
| Input | 33 upload.single('file')(req, res, (err) =&gt; { / 45 if (!req.file) { / 51 if (req.file.size &gt; ceilingMb * 1024 * 1024) { / 57 const mime = req.file.mimetype; / 85 stream.end(req.file.buffer); / 99 fileName: req.file.originalname, / 100 fileSize: req.file.size, / 102 mimeType: req.file.mimetype, / 116 fileName: req.file.originalname, / 117 fileSize: req.file.size |
| Responses and errors | 30 return res.status(403).json({ error: 'Media uploads are temporarily disabled by administrator.' }); / 36 return res.status(500).json({ error: 'Multer error: ' + err.message }); / 46 return res.status(400).json({ error: 'No file uploaded' }); / 52 return res.status(400).json({ error: `File size exceeds the platform limit of ${ceilingMb}MB.` }); / 111 res.json({ / 121 res.status(500).json({ error: 'Cloudinary upload failed: ' + (err.message &#124;&#124; 'Unknown error') }); |
| Guard and recovery | 29 if (flags?.enableRichMediaUploads === false) { / 34 if (err) { / 40 } catch (flagErr) { / 45 if (!req.file) { / 51 if (req.file.size &gt; ceilingMb * 1024 * 1024) { / 59 if (mime.startsWith('image/')) { / 62 } else if (mime.startsWith('video/')) { / 65 } else if (mime.startsWith('audio/')) { / 81 if (error) return reject(error); / 107 } catch (saveErr) { / 119 } catch (err) { |
| Service calls or changes | 28 const flags = await store.getPlatformSetting('featureFlags', {}); / 50 const ceilingMb = await store.getPlatformSetting('fileUploadCeilingMb', 25); / 89 const cloudinaryResult = await uploadToCloudinary(); / 96 mediaDoc = await MediaUploadModel.create({ |

### API-041 on join-channel

| Aspect | Line and source expression |
| --- | --- |
| Input | 134 socket.on('join-channel', async (channelId) =&gt; { |
| Responses and errors | See handler |
| Guard and recovery | 137 if (channel && channel.members.includes(userId)) { / 143 } catch (err) { |
| Service calls or changes | 136 const channel = await store.getChannelById(channelId); / 138 socket.join(channelId); |

### API-042 on leave-channel

| Aspect | Line and source expression |
| --- | --- |
| Input | 148 socket.on('leave-channel', (channelId) =&gt; { |
| Responses and errors | See handler |
| Guard and recovery |  |
| Service calls or changes | 149 socket.leave(channelId); |

### API-043 on send-message

| Aspect | Line and source expression |
| --- | --- |
| Input | 152 socket.on('send-message', async (data, callback) =&gt; { / 154 const { channelId, content, media, parentId, quote, type } = data; |
| Responses and errors | 159 callback({ error: 'Unauthorized to send message in this channel' }); / 166 callback({ error: 'This channel is archived or restricted from posting' }); / 174 callback({ error: senderProfile?.suspendedReason ? `Account suspended: ${senderProfile.suspendedReason}` : 'Account suspended or deactivated' }); / 176 socket.emit('account-suspended', { reason: senderProfile?.suspendedReason &#124;&#124; 'Administrative action' }); / 191 socket.to(channelId).emit('new-message', newMsg); / 199 io.to(sId).emit('notification-alert', { / 211 callback({ success: true, message: newMsg }); / 216 callback({ error: 'Failed to send message' }); |
| Guard and recovery | 157 if (!channel &#124;&#124; !channel.members.includes(userId)) { / 158 if (typeof callback === 'function') { / 164 if (channel.isArchived &#124;&#124; channel.isRestricted) { / 165 if (typeof callback === 'function') { / 172 if (!senderProfile &#124;&#124; senderProfile.isSuspended &#124;&#124; senderProfile.isDeactivated) { / 173 if (typeof callback === 'function') { / 193 if (channel) { / 195 if (memberId !== userId) { / 197 if (recipientSockets) { / 210 if (typeof callback === 'function') { / 213 } catch (err) { / 215 if (typeof callback === 'function') { |
| Service calls or changes | 156 const channel = await store.getChannelById(channelId); / 171 const senderProfile = await store.findUserById(userId); / 181 const newMsg = await store.createMessage({ |

### API-044 on vote-poll

| Aspect | Line and source expression |
| --- | --- |
| Input | 221 socket.on('vote-poll', async ({ messageId, optionIndex, channelId }) =&gt; { |
| Responses and errors | 245 io.to(channelId).emit('poll-updated', { messageId, poll: pollData, channelId }); |
| Guard and recovery | 224 if (msg && msg.type === 'poll') { / 227 if (!option) return; / 232 if (userIdx &gt; -1) { / 235 if (!pollData.allowMultiple) { / 247 } catch (err) { |
| Service calls or changes | 223 const msg = await store.getMessageById(messageId); / 244 const updatedMsg = await store.updateMessageContent(messageId, JSON.stringify(pollData)); |

### API-045 on call-user

| Aspect | Line and source expression |
| --- | --- |
| Input | 252 socket.on('call-user', async ({ channelId, isVideo }) =&gt; { |
| Responses and errors | 266 socket.to(channelId).emit('incoming-call', payload); / 274 io.to(sId).emit('incoming-call', payload); |
| Guard and recovery | 268 if (channel && channel.members) { / 270 if (memberId !== userId) { / 272 if (recipientSockets) { |
| Service calls or changes | 253 const callerUser = await store.findUserById(userId); / 254 const channel = await store.getChannelById(channelId); |

### API-046 on accept-call

| Aspect | Line and source expression |
| --- | --- |
| Input | 282 socket.on('accept-call', async ({ channelId }) =&gt; { |
| Responses and errors | 295 io.to(channelId).emit('call-accepted', payload); / 302 io.to(sId).emit('call-accepted', payload); |
| Guard and recovery | 297 if (channel && channel.members) { / 300 if (recipientSockets) { |
| Service calls or changes | 283 const acceptorUser = await store.findUserById(userId); / 284 const channel = await store.getChannelById(channelId); |

### API-047 on reject-call

| Aspect | Line and source expression |
| --- | --- |
| Input | 309 socket.on('reject-call', async ({ channelId }) =&gt; { |
| Responses and errors | 311 socket.to(channelId).emit('call-rejected', { channelId, userId }); / 318 io.to(sId).emit('call-rejected', { channelId, userId }); |
| Guard and recovery | 312 if (channel && channel.members) { / 314 if (memberId !== userId) { / 316 if (recipientSockets) { |
| Service calls or changes | 310 const channel = await store.getChannelById(channelId); |

### API-048 on end-call

| Aspect | Line and source expression |
| --- | --- |
| Input | 326 socket.on('end-call', async ({ channelId }) =&gt; { |
| Responses and errors | 328 io.to(channelId).emit('call-ended', { channelId, userId }); / 334 io.to(sId).emit('call-ended', { channelId, userId }); |
| Guard and recovery | 329 if (channel && channel.members) { / 332 if (recipientSockets) { |
| Service calls or changes | 327 const channel = await store.getChannelById(channelId); |

### API-049 on webrtc-signal

| Aspect | Line and source expression |
| --- | --- |
| Input | 341 socket.on('webrtc-signal', ({ toUserId, signal, type }) =&gt; { |
| Responses and errors | 345 io.to(sId).emit('webrtc-signal', { |
| Guard and recovery | 343 if (targetSockets) { |
| Service calls or changes | No direct write identified |

### API-050 on call-toggle-media

| Aspect | Line and source expression |
| --- | --- |
| Input | 354 socket.on('call-toggle-media', ({ channelId, mediaType, isEnabled }) =&gt; { |
| Responses and errors | 355 socket.to(channelId).emit('participant-media-toggled', { |
| Guard and recovery |  |
| Service calls or changes | No direct write identified |

### API-051 on typing-start

| Aspect | Line and source expression |
| --- | --- |
| Input | 362 socket.on('typing-start', ({ channelId }) =&gt; { |
| Responses and errors | 363 socket.to(channelId).emit('user-typing', { |
| Guard and recovery |  |
| Service calls or changes | No direct write identified |

### API-052 on typing-stop

| Aspect | Line and source expression |
| --- | --- |
| Input | 370 socket.on('typing-stop', ({ channelId }) =&gt; { |
| Responses and errors | 371 socket.to(channelId).emit('user-stop-typing', { |
| Guard and recovery |  |
| Service calls or changes | No direct write identified |

### API-053 on toggle-reaction

| Aspect | Line and source expression |
| --- | --- |
| Input | 377 socket.on('toggle-reaction', async ({ messageId, emoji, channelId }) =&gt; { |
| Responses and errors | 381 io.to(channelId).emit('reaction-updated', { |
| Guard and recovery | 380 if (updatedMsg) { / 387 } catch (err) { |
| Service calls or changes | 379 const updatedMsg = await store.toggleReaction(messageId, userId, emoji); |

### API-054 on mark-read

| Aspect | Line and source expression |
| --- | --- |
| Input | 392 socket.on('mark-read', async ({ channelId }) =&gt; { |
| Responses and errors | 395 io.to(channelId).emit('messages-read', { |
| Guard and recovery | 400 } catch (err) { |
| Service calls or changes | 394 await store.markMessageRead(channelId, userId); |

### API-055 on mark-delivered

| Aspect | Line and source expression |
| --- | --- |
| Input | 405 socket.on('mark-delivered', async ({ messageId, channelId }) =&gt; { |
| Responses and errors | 409 io.to(channelId).emit('message-delivered', { |
| Guard and recovery | 408 if (updated) { / 415 } catch (err) { |
| Service calls or changes | 407 const updated = await store.markMessageDelivered(messageId, userId); |

### API-056 on mark-channel-delivered

| Aspect | Line and source expression |
| --- | --- |
| Input | 420 socket.on('mark-channel-delivered', async ({ channelId }) =&gt; { |
| Responses and errors | 423 io.to(channelId).emit('channel-delivered', { |
| Guard and recovery | 427 } catch (err) { |
| Service calls or changes | 422 await store.markChannelMessagesDelivered(channelId, userId); |

### API-057 on delete-message

| Aspect | Line and source expression |
| --- | --- |
| Input | 432 socket.on('delete-message', async ({ messageId, channelId }, callback) =&gt; { |
| Responses and errors | 436 io.to(channelId).emit('message-deleted', { messageId, channelId }); / 437 if (typeof callback === 'function') callback({ success: true }); / 441 if (typeof callback === 'function') callback({ error: err.message }); |
| Guard and recovery | 435 if (result) { / 437 if (typeof callback === 'function') callback({ success: true }); / 439 } catch (err) { / 441 if (typeof callback === 'function') callback({ error: err.message }); |
| Service calls or changes | 434 const result = await store.deleteMessage(messageId, userId); |

### API-058 on delete-channel

| Aspect | Line and source expression |
| --- | --- |
| Input | 445 socket.on('delete-channel', async ({ channelId }, callback) =&gt; { |
| Responses and errors | 450 else io.to(channelId).emit('channel-deleted', {channelId,action:result.action,userId}); / 451 io.to(channelId).emit('channel-details-changed',{channelId}); / 452 if (typeof callback === 'function') callback({ success: true, result }); / 456 if (typeof callback === 'function') callback({ error: err.message }); |
| Guard and recovery | 448 if (result) { / 449 if(result.action==='left') syncRoom([userId],channelId,false); / 452 if (typeof callback === 'function') callback({ success: true, result }); / 454 } catch (err) { / 456 if (typeof callback === 'function') callback({ error: err.message }); |
| Service calls or changes | 447 const result = await store.deleteChannel(channelId, userId); |

### API-059 on channel-updated

| Aspect | Line and source expression |
| --- | --- |
| Input | 460 socket.on('channel-updated', ({ channelId }) =&gt; { |
| Responses and errors | 461 io.to(channelId).emit('channel-details-changed', { channelId }); |
| Guard and recovery |  |
| Service calls or changes | No direct write identified |

### API-060 on update-status

| Aspect | Line and source expression |
| --- | --- |
| Input | 464 socket.on('update-status', async ({ status, statusText }) =&gt; { |
| Responses and errors | See handler |
| Guard and recovery | 468 } catch (err) { |
| Service calls or changes | 466 const updated = await store.updateUser(userId, { status, statusText }); / 467 await presence(userId,updated); |

### API-061 on disconnect

| Aspect | Line and source expression |
| --- | --- |
| Input | 473 socket.on('disconnect', async () =&gt; { |
| Responses and errors | 498 sock.emit('account-suspended', { reason }); / 512 ioInstance.to(socketId).emit(event, data); / 533 ioInstance.emit('announcement-published', announcement); / 539 ioInstance.emit('maintenance-status', maintenance); |
| Guard and recovery | 476 if (sSet) { / 478 if (sSet.size === 0) { / 491 if (!userId) return; / 494 if (sSet && ioInstance) { / 497 if (sock) { / 507 if (!userId) return false; / 510 if (sSet && ioInstance) { / 532 if (ioInstance) { / 538 if (ioInstance) { |
| Service calls or changes | 477 sSet.delete(socket.id); / 479 userSockets.delete(userId); / 481 const updatedUser = await store.updateUser(userId, { status: 'offline', lastSeen: nowIso }); / 482 await presence(userId,updatedUser); / 485 socketUserMap.delete(socket.id); / 502 userSockets.delete(strUserId); |

## Client triggers, requests, storage and integrations

| Source | Operation |
| --- | --- |
| ../client/src/App.jsx:38 | localStorage.getItem('chat_theme') |
| ../client/src/App.jsx:54 | localStorage.setItem('chat_theme', theme) |
| ../client/src/components/Auth/AuthModal.jsx:17 | localStorage.getItem('saved_chat_username') |
| ../client/src/components/Auth/AuthModal.jsx:18 | localStorage.getItem('saved_chat_password') |
| ../client/src/components/Auth/AuthModal.jsx:36 | localStorage.setItem('saved_chat_username', username) |
| ../client/src/components/Auth/AuthModal.jsx:37 | localStorage.setItem('saved_chat_password', password) |
| ../client/src/components/Auth/AuthModal.jsx:39 | localStorage.removeItem('saved_chat_username') |
| ../client/src/components/Auth/AuthModal.jsx:40 | localStorage.removeItem('saved_chat_password') |
| ../client/src/components/Auth/ProfileModal.jsx:67 | navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } }) |
| ../client/src/components/Auth/ProfileModal.jsx:132 | api.uploadFile(token, file) |
| ../client/src/components/Auth/ProfileModal.jsx:146 | socket.emit('update-status', { status, statusText }) |
| ../client/src/components/Chat/CameraModal.jsx:54 | fetch(capturedImage) |
| ../client/src/components/Chat/CameraModal.jsx:57 | api.uploadFile(token, file) |
| ../client/src/components/Chat/ContactModal.jsx:16 | api.getAllUsers(token) .then(data =&gt; setUsersList(data &#124;&#124; [])) .catch(err =&gt; console.error('Error fetching users:', err)) |
| ../client/src/components/Chat/ContactModal.jsx:16 | api.getAllUsers(token) .then(data =&gt; setUsersList(data &#124;&#124; [])) |
| ../client/src/components/Chat/ContactModal.jsx:16 | api.getAllUsers(token) |
| ../client/src/components/Chat/MemberDrawer.jsx:23 | api.getAllUsers(token) |
| ../client/src/components/Chat/MemberDrawer.jsx:40 | api.removeChannelMember(token, channel.id, userId) |
| ../client/src/components/Chat/MemberDrawer.jsx:42 | socket.emit('channel-updated', { channelId: channel.id }) |
| ../client/src/components/Chat/MemberDrawer.jsx:51 | api.addChannelMember(token, channel.id, selectedUserId) |
| ../client/src/components/Chat/MemberDrawer.jsx:54 | socket.emit('channel-updated', { channelId: channel.id }) |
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
| ../client/src/components/Chat/ThreadDrawer.jsx:25 | api.getThreadReplies(token, activeThread.id) |
| ../client/src/components/Friends/FriendsView.jsx:25 | api.getFriends(token) |
| ../client/src/components/Friends/FriendsView.jsx:34 | api.getFriendRequests(token) |
| ../client/src/components/Friends/FriendsView.jsx:51 | api.searchUsersForFriends(token, searchQuery) |
| ../client/src/components/Friends/FriendsView.jsx:67 | api.sendFriendRequest(token, userId) |
| ../client/src/components/Friends/FriendsView.jsx:77 | api.acceptFriendRequest(token, requestId) |
| ../client/src/components/Friends/FriendsView.jsx:87 | api.declineFriendRequest(token, requestId) |
| ../client/src/components/Friends/FriendsView.jsx:97 | api.removeFriend(token, friendId) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:60 | api.getChannelDetails(token, channel.id) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:68 | api.getFriends(token) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:95 | api.updateChannel(token, channel.id, { name: channelName.trim(), description: channelDesc.trim() }) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:103 | socket.emit('channel-updated', { channelId: channel.id }) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:117 | api.addChannelMember(token, channel.id, selectedAddUserId) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:122 | socket.emit('channel-updated', { channelId: channel.id }) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:140 | api.removeChannelMember(token, channel.id, targetUserId) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:144 | socket.emit('channel-updated', { channelId: channel.id }) |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:164 | socket.emit('channel-updated', { channelId: channel.id }) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:20 | api.getFriends(token) .then(data =&gt; setUsers(data)) .catch(err =&gt; console.error("Failed to load friends", err)) .finally(() =&gt; setLoading(false)) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:20 | api.getFriends(token) .then(data =&gt; setUsers(data)) .catch(err =&gt; console.error("Failed to load friends", err)) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:20 | api.getFriends(token) .then(data =&gt; setUsers(data)) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:20 | api.getFriends(token) |
| ../client/src/components/Sidebar/CreateChannelModal.jsx:39 | api.createChannel(token, { name, description, members: Array.from(selectedUsers) }) |
| ../client/src/components/Sidebar/Sidebar.jsx:35 | social(token,'/pending') |
| ../client/src/components/Sidebar/Sidebar.jsx:124 | openSocial() |
| ../client/src/components/Sidebar/Sidebar.jsx:126 | openSocial('Requests') |
| ../client/src/components/Sidebar/StartDMModal.jsx:16 | api.getAllUsers(token) .then(data =&gt; { setUsers(data.filter(u =&gt; u.id !== user.id)); }) .finally(() =&gt; setLoading(false)) |
| ../client/src/components/Sidebar/StartDMModal.jsx:16 | api.getAllUsers(token) .then(data =&gt; { setUsers(data.filter(u =&gt; u.id !== user.id)); }) |
| ../client/src/components/Sidebar/StartDMModal.jsx:16 | api.getAllUsers(token) |
| ../client/src/components/Sidebar/StartDMModal.jsx:25 | api.getOrCreateDM(token, targetUserId) |
| ../client/src/components/Sidebar/UserProfilePanel.jsx:19 | localStorage.getItem('nexchat_show_status') |
| ../client/src/components/Sidebar/UserProfilePanel.jsx:25 | localStorage.getItem('nexchat_show_status') |
| ../client/src/components/Social/SocialHub.jsx:54 | navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }) |
| ../client/src/components/Social/SocialHub.jsx:163 | api.social(token, '?q=' + encodeURIComponent(query)) |
| ../client/src/components/Social/SocialHub.jsx:235 | api.social(token, '/' + path, method, body) |
| ../client/src/components/Social/SocialHub.jsx:272 | api.getOrCreateDM(token, person.id) |
| ../client/src/components/Social/SocialHub.jsx:308 | post(circle ? 'circles' : 'communities', draft) |
| ../client/src/components/Social/SocialHub.jsx:386 | post('requests', { to: person.id, intro: fields.intro }) |
| ../client/src/components/Social/SocialHub.jsx:389 | post('block/' + person.id, { block: true }, 'PUT') |
| ../client/src/components/Social/SocialHub.jsx:395 | api.submitReport(token, { targetType: dialog.targetType, targetId: dialog.targetId, ...fields, }) |
| ../client/src/components/Social/SocialHub.jsx:402 | post('circles/' + dialog.id, {}, 'DELETE') |
| ../client/src/components/Social/SocialHub.jsx:468 | post('communities/' + c.id + '/join') |
| ../client/src/components/Social/SocialHub.jsx:477 | post('communities/' + c.id + '/leave') |
| ../client/src/components/Social/SocialHub.jsx:539 | api.sendFriendRequest(token, p.id) |
| ../client/src/components/Social/SocialHub.jsx:650 | post('requests/' + r.id + '/' + action) |
| ../client/src/components/Social/SocialHub.jsx:744 | post( 'preferences', { ...settings, interests: Array.isArray(settings.interests) ? settings.interests : settings.interests.split(','), }, 'PUT', ) |
| ../client/src/components/Social/SocialHub.jsx:768 | post('block/' + p.id, { block: false }, 'PUT') |
| ../client/src/components/UI/AnnouncementBanner.jsx:63 | localStorage.getItem('nexchat_dismissed_announcements') |
| ../client/src/components/UI/AnnouncementBanner.jsx:72 | api.getPublicAnnouncements() .then(res =&gt; { if (res && Array.isArray(res.announcements)) { setAnnouncements(res.announcements); } }) .catch(err =&gt; { // Silently handle if disabled or offline }) |
| ../client/src/components/UI/AnnouncementBanner.jsx:72 | api.getPublicAnnouncements() .then(res =&gt; { if (res && Array.isArray(res.announcements)) { setAnnouncements(res.announcements); } }) |
| ../client/src/components/UI/AnnouncementBanner.jsx:72 | api.getPublicAnnouncements() |
| ../client/src/components/UI/AnnouncementBanner.jsx:107 | localStorage.setItem('nexchat_dismissed_announcements', JSON.stringify(updated)) |
| ../client/src/components/UI/AppSettingsModal.jsx:65 | localStorage.getItem('nexchat_compact_mode') |
| ../client/src/components/UI/AppSettingsModal.jsx:68 | localStorage.getItem('nexchat_font_size') |
| ../client/src/components/UI/AppSettingsModal.jsx:71 | localStorage.getItem('nexchat_clock_format') |
| ../client/src/components/UI/AppSettingsModal.jsx:75 | localStorage.getItem('nexchat_enter_to_send') |
| ../client/src/components/UI/AppSettingsModal.jsx:78 | localStorage.getItem('nexchat_auto_scroll') |
| ../client/src/components/UI/AppSettingsModal.jsx:81 | localStorage.getItem('nexchat_auto_preview') |
| ../client/src/components/UI/AppSettingsModal.jsx:84 | localStorage.getItem('nexchat_show_typing') |
| ../client/src/components/UI/AppSettingsModal.jsx:87 | localStorage.getItem('nexchat_markdown_enabled') |
| ../client/src/components/UI/AppSettingsModal.jsx:90 | localStorage.getItem('nexchat_send_sound') |
| ../client/src/components/UI/AppSettingsModal.jsx:94 | localStorage.getItem('nexchat_sound_enabled') |
| ../client/src/components/UI/AppSettingsModal.jsx:97 | localStorage.getItem('nexchat_dm_alerts') |
| ../client/src/components/UI/AppSettingsModal.jsx:100 | localStorage.getItem('nexchat_mention_alerts') |
| ../client/src/components/UI/AppSettingsModal.jsx:108 | localStorage.getItem('nexchat_call_chime') |
| ../client/src/components/UI/AppSettingsModal.jsx:111 | localStorage.getItem('nexchat_auto_mute_mic') |
| ../client/src/components/UI/AppSettingsModal.jsx:114 | localStorage.getItem('nexchat_auto_cam_off') |
| ../client/src/components/UI/AppSettingsModal.jsx:118 | localStorage.getItem('nexchat_show_status') |
| ../client/src/components/UI/AppSettingsModal.jsx:121 | localStorage.getItem('nexchat_read_receipts') |
| ../client/src/components/UI/AppSettingsModal.jsx:124 | localStorage.getItem('nexchat_allow_dms') |
| ../client/src/components/UI/AppSettingsModal.jsx:143 | Notification.requestPermission() |
| ../client/src/components/UI/AppSettingsModal.jsx:159 | localStorage.removeItem(k) |
| ../client/src/components/UI/MediaPreviewModal.jsx:51 | fetch(url) |
| ../client/src/components/UI/SearchModal.jsx:25 | api.searchMessages(token, query) |
| ../client/src/context/AuthContext.jsx:10 | localStorage.getItem('chat_token') |
| ../client/src/context/AuthContext.jsx:20 | localStorage.removeItem('chat_token') |
| ../client/src/context/AuthContext.jsx:28 | api.getMe(token) |
| ../client/src/context/AuthContext.jsx:41 | api.loginUser(username, password) |
| ../client/src/context/AuthContext.jsx:45 | localStorage.setItem('chat_token', data.token) |
| ../client/src/context/AuthContext.jsx:50 | api.registerUser(userData) |
| ../client/src/context/AuthContext.jsx:54 | localStorage.setItem('chat_token', data.token) |
| ../client/src/context/AuthContext.jsx:59 | api.updateProfile(token, profileData) |
| ../client/src/context/CallContext.jsx:42 | localStorage.getItem('nexchat_call_chime') |
| ../client/src/context/CallContext.jsx:105 | socket.emit('webrtc-signal', { toUserId: targetUserId, signal: event.candidate, type: 'candidate' }) |
| ../client/src/context/CallContext.jsx:131 | socket.emit('reject-call', { channelId }) |
| ../client/src/context/CallContext.jsx:148 | socket.emit('webrtc-signal', { toUserId: acceptorUser.id, signal: offer, type: 'offer' }) |
| ../client/src/context/CallContext.jsx:181 | socket.emit('webrtc-signal', { toUserId: fromUserId, signal: answer, type: 'answer' }) |
| ../client/src/context/CallContext.jsx:232 | navigator.mediaDevices.getUserMedia({ video: videoMode, audio: true }) |
| ../client/src/context/CallContext.jsx:241 | localStorage.getItem('nexchat_auto_mute_mic') |
| ../client/src/context/CallContext.jsx:242 | localStorage.getItem('nexchat_auto_cam_off') |
| ../client/src/context/CallContext.jsx:253 | socket.emit('call-user', { channelId, isVideo: videoMode }) |
| ../client/src/context/CallContext.jsx:270 | navigator.mediaDevices.getUserMedia({ video: videoMode, audio: true }) |
| ../client/src/context/CallContext.jsx:279 | localStorage.getItem('nexchat_auto_mute_mic') |
| ../client/src/context/CallContext.jsx:280 | localStorage.getItem('nexchat_auto_cam_off') |
| ../client/src/context/CallContext.jsx:291 | socket.emit('accept-call', { channelId: incomingCall.channelId }) |
| ../client/src/context/CallContext.jsx:302 | socket.emit('reject-call', { channelId: incomingCall.channelId }) |
| ../client/src/context/CallContext.jsx:309 | socket.emit('end-call', { channelId: activeCallChannelId }) |
| ../client/src/context/CallContext.jsx:328 | socket.emit('call-toggle-media', { channelId: activeCallChannelId, mediaType: 'audio', isEnabled: audioTrack ? audioTrack.enabled : true }) |
| ../client/src/context/CallContext.jsx:345 | navigator.mediaDevices.getUserMedia({ video: true }) |
| ../client/src/context/CallContext.jsx:364 | socket.emit('call-toggle-media', { channelId: activeCallChannelId, mediaType: 'video', isEnabled: videoTrack ? videoTrack.enabled : true }) |
| ../client/src/context/CallContext.jsx:375 | navigator.mediaDevices.getUserMedia({ video: true, audio: true }) |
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
| ../client/src/services/api.js:24 | fetch(`${API_BASE}/auth/login`, { method: 'POST', headers: getHeaders(), body: JSON.stringify({ username, password }) }) |
| ../client/src/services/api.js:35 | fetch(`${API_BASE}/auth/register`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(userData) }) |
| ../client/src/services/api.js:46 | fetch(`${API_BASE}/auth/me`, { headers: getHeaders(token) }) |
| ../client/src/services/api.js:55 | fetch(`${API_BASE}/auth/profile`, { method: 'PUT', headers: getHeaders(token), body: JSON.stringify(profileData) }) |
| ../client/src/services/api.js:66 | fetch(`${API_BASE}/auth/presets`) |
| ../client/src/services/api.js:71 | fetch(`${API_BASE}/auth/users`, { headers: getHeaders(token) }) |
| ../client/src/services/api.js:78 | fetch(`${API_BASE}/friends`, { headers: getHeaders(token) }) |
| ../client/src/services/api.js:86 | fetch(`${API_BASE}/friends/requests`, { headers: getHeaders(token) }) |
| ../client/src/services/api.js:94 | fetch(`${API_BASE}/friends/search?q=${encodeURIComponent(query)}`, { headers: getHeaders(token) }) |
| ../client/src/services/api.js:102 | fetch(`${API_BASE}/friends/requests`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify({ to: toUserId }) }) |
| ../client/src/services/api.js:113 | fetch(`${API_BASE}/friends/requests/${requestId}/accept`, { method: 'POST', headers: getHeaders(token) }) |
| ../client/src/services/api.js:123 | fetch(`${API_BASE}/friends/requests/${requestId}`, { method: 'DELETE', headers: getHeaders(token) }) |
| ../client/src/services/api.js:133 | fetch(`${API_BASE}/friends/${friendId}`, { method: 'DELETE', headers: getHeaders(token) }) |
| ../client/src/services/api.js:143 | fetch(`${API_BASE}/channels`, { headers: getHeaders(token) }) |
| ../client/src/services/api.js:152 | fetch(`${API_BASE}/channels/${channelId}`, { headers: getHeaders(token) }) |
| ../client/src/services/api.js:161 | fetch(`${API_BASE}/channels/${channelId}`, { method: 'PUT', headers: getHeaders(token), body: JSON.stringify(updates) }) |
| ../client/src/services/api.js:172 | fetch(`${API_BASE}/channels`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify(channelData) }) |
| ../client/src/services/api.js:183 | fetch(`${API_BASE}/channels/${channelId}/members`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify({ userId }) }) |
| ../client/src/services/api.js:194 | fetch(`${API_BASE}/channels/${channelId}/members/${userId}`, { method: 'DELETE', headers: getHeaders(token) }) |
| ../client/src/services/api.js:225 | fetch(`${API_BASE}/channels/dm`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify({ targetUserId }) }) |
| ../client/src/services/api.js:247 | fetch(url, { headers: getHeaders(token) }) |
| ../client/src/services/api.js:256 | fetch(`${API_BASE}/messages/thread/${parentId}`, { headers: getHeaders(token) }) |
| ../client/src/services/api.js:265 | fetch(url, { headers: getHeaders(token) }) |
| ../client/src/services/api.js:274 | fetch(`${API_BASE}/upload`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: formData }) |
| ../client/src/services/api.js:294 | fetch(`${API_BASE}/messages/${messageId}`, { method: 'DELETE', headers: getHeaders(token) }) |
| ../client/src/services/api.js:309 | fetch(`${API_BASE}/channels/${channelId}`, { method: 'DELETE', headers: getHeaders(token) }) |
| ../client/src/services/api.js:607 | fetch(`${API_BASE}/reports`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify({ targetType, targetId, category, description }) }) |
| ../client/src/services/api.js:618 | fetch(`${API_BASE}/reports/appeal`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, email, statement }) }) |
| ../client/src/services/api.js:633 | fetch(`${API_BASE}/announcements`) |
| ../client/src/services/api.js:640 | fetch(`${API_BASE}/settings/public`) |
| ../client/src/services/api.js:805 | fetch(API_BASE + '/social' + path, { method, headers: getHeaders(token), body: body ? JSON.stringify(body) : undefined }) |
| ../client/src/services/sound.js:6 | localStorage.getItem('nexchat_sound_enabled') |
| ../client/src/services/sound.js:65 | localStorage.setItem('nexchat_sound_enabled', String(this.enabled)) |
| ../client/src/services/sound.js:73 | localStorage.setItem('nexchat_sound_enabled', String(this.enabled)) |
| ../client/src/utils/appSettings.js:30 | localStorage.getItem(key) |
| ../client/src/utils/appSettings.js:43 | localStorage.setItem(key, strVal) |
| mobile-web/Discover.jsx:50 | api.social(token,'?q=').then(data=&gt;{ const pending=new Set(data.requests.map(r=&gt;r.user.id)); if(live)setPeople(data.people.filter(p=&gt;!pending.has(p.id))); }).catch(e=&gt;{if(live){setError(e.message);setPeople([… |
| mobile-web/Discover.jsx:50 | api.social(token,'?q=').then(data=&gt;{ const pending=new Set(data.requests.map(r=&gt;r.user.id)); if(live)setPeople(data.people.filter(p=&gt;!pending.has(p.id))); }) |
| mobile-web/Discover.jsx:50 | api.social(token,'?q=') |
| mobile-web/Discover.jsx:94 | api.sendFriendRequest(token,active.id) |
| mobile-web/Discover.jsx:107 | api.social(token,'/requests','POST',{to:active.id,intro:intro.trim()}) |
| mobile-web/Discover.jsx:110 | api.getOrCreateDM(token,active.id) |
| mobile-web/Dock.jsx:103 | openSocial(label) |
| mobile-web/Dock.jsx:159 | api.social(token,'?q=') |
| mobile-web/Dock.jsx:303 | openSocial('Requests') |
| mobile-web/Dock.jsx:310 | openSocial('Circles') |
| mobile-web/Dock.jsx:346 | api.uploadFile(token,file) |
| mobile-web/Dock.jsx:389 | api.getFriendRequests(token) |
| mobile-web/Dock.jsx:392 | api.getFriends(token) |
| mobile-web/Dock.jsx:392 | api.searchUsersForFriends(token,query.trim()) |
| mobile-web/Dock.jsx:407 | api.getOrCreateDM(token,id) |
| mobile-web/Dock.jsx:427 | api.acceptFriendRequest(token,id) |
| mobile-web/Dock.jsx:428 | api.declineFriendRequest(token,id) |
| mobile-web/Dock.jsx:430 | api.sendFriendRequest(token,id) |
| mobile-web/Dock.jsx:435 | api.removeFriend(token,id) |
| mobile-web/Settings.jsx:30 | social(token,'?q=') |
| mobile-web/Settings.jsx:64 | openSocial('My ID') |
| mobile-web/Settings.jsx:84 | openSocial('Privacy') |
| mobile-web/Settings.jsx:86 | openSocial('My ID') |
| mobile-web/entry.jsx:18 | post('session', value) |
| mobile-web/entry.jsx:25 | post('theme', document.documentElement.dataset.theme) |
| mobile-web/entry.jsx:29 | post('ready') |
| mobile-web/entry.jsx:30 | post('ready') |
| mobile-web/navigation.jsx:8 | router.replace(href) |
| src/app/chat.jsx:45 | api.getOrCreateDM(token, friendId) |
| src/app/chat.jsx:46 | api.createChannel(token, { name: value.trim(), description: '', members: [] }) |
| src/app/chat.jsx:63 | api.getChannelDetails(token, id) |
| src/app/index.jsx:12 | router.replace('/chat') |
| src/app/index.jsx:14 | router.replace('/login') |
| src/app/login.jsx:35 | router.replace('/chat') |
| src/components/Chat/MessageInput.jsx:43 | socket.emit('typing-start', { channelId }) |
| src/components/Chat/MessageInput.jsx:46 | socket.emit('typing-stop', { channelId }) |
| src/components/Chat/MessageInput.jsx:69 | socket.emit('typing-stop', { channelId }) |
| src/components/Chat/MessageInput.jsx:84 | api.uploadFile(token, file) |
| src/components/Chat/MessageInput.jsx:99 | navigator.mediaDevices.getUserMedia({ audio: true }) |
| src/components/Chat/MessageInput.jsx:108 | api.uploadFile(token, audioFile) |
| src/components/Friends/FriendsView.jsx:20 | api.getFriends(token) |
| src/components/Friends/FriendsView.jsx:29 | api.getFriendRequests(token) |
| src/components/Friends/FriendsView.jsx:48 | api.searchUsersForFriends(token, searchQuery) |
| src/components/Friends/FriendsView.jsx:64 | api.sendFriendRequest(token, userId) |
| src/components/Friends/FriendsView.jsx:73 | api.acceptFriendRequest(token, requestId) |
| src/components/Friends/FriendsView.jsx:83 | api.declineFriendRequest(token, requestId) |
| src/components/Friends/FriendsView.jsx:98 | api.removeFriend(token, friendId) |
| src/components/MobileClient.jsx:52 | SecureStore.getItemAsync(key) |
| src/components/MobileClient.jsx:57 | SecureStore.setItemAsync(key, value) |
| src/components/MobileClient.jsx:57 | SecureStore.deleteItemAsync(key) |
| src/context/AuthContext.jsx:17 | SecureStore.getItemAsync(TOKEN_KEY) |
| src/context/AuthContext.jsx:30 | SecureStore.deleteItemAsync(TOKEN_KEY) |
| src/context/AuthContext.jsx:35 | api.loginUser(username, password) |
| src/context/AuthContext.jsx:39 | SecureStore.setItemAsync(TOKEN_KEY, data.token) |
| src/context/AuthContext.jsx:45 | api.registerUser(userData) |
| src/context/AuthContext.jsx:49 | SecureStore.setItemAsync(TOKEN_KEY, data.token) |
| src/context/AuthContext.jsx:55 | api.updateProfile(token, profileData) |
| src/context/AuthContext.jsx:68 | api.getMe(token) |
| src/context/CallContext.jsx:59 | socket.emit('call-user', { channelId, isVideo: videoMode }) |
| src/context/CallContext.jsx:69 | socket.emit('accept-call', { channelId: incomingCall.channelId }) |
| src/context/CallContext.jsx:75 | socket.emit('reject-call', { channelId: incomingCall.channelId }) |
| src/context/CallContext.jsx:83 | socket.emit('end-call', { channelId: activeCallChannelId }) |
| src/context/ChatContext.jsx:37 | api.getChannels(token) |
| src/context/ChatContext.jsx:55 | api.getMessages(token, channelId, before) |
| src/context/ChatContext.jsx:63 | socket.emit('mark-channel-delivered', { channelId }) |
| src/context/ChatContext.jsx:64 | socket.emit('mark-read', { channelId }) |
| src/context/ChatContext.jsx:76 | socket.emit('join-channel', activeChannelId) |
| src/context/ChatContext.jsx:90 | socket.emit('mark-delivered', { messageId: msg.id, channelId: msg.channelId }) |
| src/context/ChatContext.jsx:98 | socket.emit('mark-read', { channelId: activeChannelId }) |
| src/context/ChatContext.jsx:221 | api.deleteMessage(token, messageId) |
| src/context/ChatContext.jsx:222 | socket.emit('delete-message', { messageId, channelId: activeChannelId }) |
| src/context/ChatContext.jsx:238 | api.deleteChannel(token, channelId) |
| src/context/ChatContext.jsx:239 | socket.emit('delete-channel', { channelId }) |
| src/context/ChatContext.jsx:268 | socket.emit('send-message', messageData, (response) =&gt; { if (messageData.channelId === activeChannelId) { if (response?.success) { setMessages((prev) =&gt; prev.map((m) =&gt; (m.id === tempId ? response.message : m)) … |
| src/context/ChatContext.jsx:300 | socket.emit('toggle-reaction', { messageId, emoji, channelId }) |
| src/services/api.js:16 | fetch(`${API_BASE}/auth/login`, { method: 'POST', headers: getHeaders(), body: JSON.stringify({ username, password }), }) |
| src/services/api.js:27 | fetch(`${API_BASE}/auth/register`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(userData), }) |
| src/services/api.js:38 | fetch(`${API_BASE}/auth/me`, { headers: getHeaders(token), }) |
| src/services/api.js:47 | fetch(`${API_BASE}/auth/profile`, { method: 'PUT', headers: getHeaders(token), body: JSON.stringify(profileData), }) |
| src/services/api.js:58 | fetch(`${API_BASE}/auth/presets`) |
| src/services/api.js:63 | fetch(`${API_BASE}/auth/users`, { headers: getHeaders(token), }) |
| src/services/api.js:70 | fetch(`${API_BASE}/friends`, { headers: getHeaders(token), }) |
| src/services/api.js:78 | fetch(`${API_BASE}/friends/requests`, { headers: getHeaders(token), }) |
| src/services/api.js:86 | fetch(`${API_BASE}/friends/search?q=${encodeURIComponent(query)}`, { headers: getHeaders(token), }) |
| src/services/api.js:94 | fetch(`${API_BASE}/friends/requests`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify({ to: toUserId }), }) |
| src/services/api.js:105 | fetch(`${API_BASE}/friends/requests/${requestId}/accept`, { method: 'POST', headers: getHeaders(token), }) |
| src/services/api.js:115 | fetch(`${API_BASE}/friends/requests/${requestId}`, { method: 'DELETE', headers: getHeaders(token), }) |
| src/services/api.js:125 | fetch(`${API_BASE}/friends/${friendId}`, { method: 'DELETE', headers: getHeaders(token), }) |
| src/services/api.js:135 | fetch(`${API_BASE}/channels`, { headers: getHeaders(token), }) |
| src/services/api.js:144 | fetch(`${API_BASE}/channels/${channelId}`, { headers: getHeaders(token), }) |
| src/services/api.js:153 | fetch(`${API_BASE}/channels/${channelId}`, { method: 'PUT', headers: getHeaders(token), body: JSON.stringify(updates), }) |
| src/services/api.js:164 | fetch(`${API_BASE}/channels`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify(channelData), }) |
| src/services/api.js:175 | fetch(`${API_BASE}/channels/${channelId}/members`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify({ userId }), }) |
| src/services/api.js:186 | fetch(`${API_BASE}/channels/${channelId}/members/${userId}`, { method: 'DELETE', headers: getHeaders(token), }) |
| src/services/api.js:217 | fetch(`${API_BASE}/channels/dm`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify({ targetUserId }), }) |
| src/services/api.js:232 | fetch(url, { headers: getHeaders(token), }) |
| src/services/api.js:241 | fetch(`${API_BASE}/messages/thread/${parentId}`, { headers: getHeaders(token), }) |
| src/services/api.js:250 | fetch(url, { headers: getHeaders(token), }) |
| src/services/api.js:259 | fetch(`${API_BASE}/upload`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, }, body: formData, }) |
| src/services/api.js:278 | fetch(`${API_BASE}/messages/${messageId}`, { method: 'DELETE', headers: getHeaders(token), }) |
| src/services/api.js:293 | fetch(`${API_BASE}/channels/${channelId}`, { method: 'DELETE', headers: getHeaders(token), }) |
| src/services/api.js:577 | fetch(`${API_BASE}/reports`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify({ targetType, targetId, category, description }), }) |
| src/services/api.js:588 | fetch(`${API_BASE}/reports/appeal`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, email, statement }), }) |
| src/services/api.js:599 | fetch(`${API_BASE}/announcements`) |
| src/services/api.js:606 | fetch(`${API_BASE}/settings/public`) |
| src/services/sound.js:9 | SecureStore.getItemAsync(SOUND_KEY) |
| src/services/sound.js:28 | SecureStore.setItemAsync(SOUND_KEY, String(soundEnabled)) |
| src/services/sound.js:36 | SecureStore.setItemAsync(SOUND_KEY, String(soundEnabled)) |

## Event register

| Source | Binding | Event | Payload or callback |
| --- | --- | --- | --- |
| ../client/src/components/Auth/ProfileModal.jsx:146 | socket.emit | 'update-status' | { status, statusText } |
| ../client/src/components/Chat/MemberDrawer.jsx:42 | socket.emit | 'channel-updated' | { channelId: channel.id } |
| ../client/src/components/Chat/MemberDrawer.jsx:54 | socket.emit | 'channel-updated' | { channelId: channel.id } |
| ../client/src/components/Chat/MessageInput.jsx:89 | socket.emit | 'typing-start' | { channelId } |
| ../client/src/components/Chat/MessageInput.jsx:94 | socket.emit | 'typing-stop' | { channelId } |
| ../client/src/components/Chat/MessageInput.jsx:120 | socket.emit | 'typing-stop' | { channelId } |
| ../client/src/components/Chat/ThreadDrawer.jsx:48 | socket.on | 'new-message' | handleNewReply |
| ../client/src/components/Chat/ThreadDrawer.jsx:50 | socket.off | 'new-message' | handleNewReply |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:103 | socket.emit | 'channel-updated' | { channelId: channel.id } |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:122 | socket.emit | 'channel-updated' | { channelId: channel.id } |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:144 | socket.emit | 'channel-updated' | { channelId: channel.id } |
| ../client/src/components/Sidebar/ChannelSettingsModal.jsx:164 | socket.emit | 'channel-updated' | { channelId: channel.id } |
| ../client/src/components/UI/AnnouncementBanner.jsx:94 | socket.on | 'announcement-published' | handleNewAnnouncement |
| ../client/src/components/UI/AnnouncementBanner.jsx:98 | socket.off | 'announcement-published' | handleNewAnnouncement |
| ../client/src/context/CallContext.jsx:105 | socket.emit | 'webrtc-signal' | { toUserId: targetUserId, signal: event.candidate, type: 'candidate' } |
| ../client/src/context/CallContext.jsx:131 | socket.emit | 'reject-call' | { channelId } |
| ../client/src/context/CallContext.jsx:148 | socket.emit | 'webrtc-signal' | { toUserId: acceptorUser.id, signal: offer, type: 'offer' } |
| ../client/src/context/CallContext.jsx:181 | socket.emit | 'webrtc-signal' | { toUserId: fromUserId, signal: answer, type: 'answer' } |
| ../client/src/context/CallContext.jsx:208 | socket.on | 'incoming-call' | handleIncomingCall |
| ../client/src/context/CallContext.jsx:209 | socket.on | 'call-accepted' | handleCallAccepted |
| ../client/src/context/CallContext.jsx:210 | socket.on | 'call-rejected' | handleCallRejected |
| ../client/src/context/CallContext.jsx:211 | socket.on | 'call-ended' | handleCallEnded |
| ../client/src/context/CallContext.jsx:212 | socket.on | 'webrtc-signal' | handleWebRTCSignal |
| ../client/src/context/CallContext.jsx:213 | socket.on | 'participant-media-toggled' | handleParticipantMediaToggled |
| ../client/src/context/CallContext.jsx:216 | socket.off | 'incoming-call' | handleIncomingCall |
| ../client/src/context/CallContext.jsx:217 | socket.off | 'call-accepted' | handleCallAccepted |
| ../client/src/context/CallContext.jsx:218 | socket.off | 'call-rejected' | handleCallRejected |
| ../client/src/context/CallContext.jsx:219 | socket.off | 'call-ended' | handleCallEnded |
| ../client/src/context/CallContext.jsx:220 | socket.off | 'webrtc-signal' | handleWebRTCSignal |
| ../client/src/context/CallContext.jsx:221 | socket.off | 'participant-media-toggled' | handleParticipantMediaToggled |
| ../client/src/context/CallContext.jsx:253 | socket.emit | 'call-user' | { channelId, isVideo: videoMode } |
| ../client/src/context/CallContext.jsx:291 | socket.emit | 'accept-call' | { channelId: incomingCall.channelId } |
| ../client/src/context/CallContext.jsx:302 | socket.emit | 'reject-call' | { channelId: incomingCall.channelId } |
| ../client/src/context/CallContext.jsx:309 | socket.emit | 'end-call' | { channelId: activeCallChannelId } |
| ../client/src/context/CallContext.jsx:328 | socket.emit | 'call-toggle-media' | { channelId: activeCallChannelId, mediaType: 'audio', isEnabled: audioTrack ? audioTrack.enabled : true } |
| ../client/src/context/CallContext.jsx:364 | socket.emit | 'call-toggle-media' | { channelId: activeCallChannelId, mediaType: 'video', isEnabled: videoTrack ? videoTrack.enabled : true } |
| ../client/src/context/ChatContext.jsx:60 | socket.emit | 'mark-channel-delivered' | { channelId } |
| ../client/src/context/ChatContext.jsx:61 | socket.emit | 'mark-read' | { channelId } |
| ../client/src/context/ChatContext.jsx:74 | socket.emit | 'join-channel' | activeChannelId |
| ../client/src/context/ChatContext.jsx:92 | socket.emit | 'mark-delivered' | { messageId: msg.id, channelId: msg.channelId } |
| ../client/src/context/ChatContext.jsx:108 | socket.emit | 'mark-read' | { channelId: activeChannelId } |
| ../client/src/context/ChatContext.jsx:222 | socket.on | 'new-message' | handleNewMessage |
| ../client/src/context/ChatContext.jsx:223 | socket.on | 'user-typing' | handleUserTyping |
| ../client/src/context/ChatContext.jsx:224 | socket.on | 'user-stop-typing' | handleUserStopTyping |
| ../client/src/context/ChatContext.jsx:225 | socket.on | 'reaction-updated' | handleReactionUpdated |
| ../client/src/context/ChatContext.jsx:226 | socket.on | 'poll-updated' | handlePollUpdated |
| ../client/src/context/ChatContext.jsx:227 | socket.on | 'messages-read' | handleMessagesRead |
| ../client/src/context/ChatContext.jsx:228 | socket.on | 'message-delivered' | handleMessageDelivered |
| ../client/src/context/ChatContext.jsx:229 | socket.on | 'channel-delivered' | handleChannelDelivered |
| ../client/src/context/ChatContext.jsx:230 | socket.on | 'channel-details-changed' | loadChannels |
| ../client/src/context/ChatContext.jsx:231 | socket.on | 'notification-alert' | alert =&gt; setNotifications(prev =&gt; [alert, ...prev]) |
| ../client/src/context/ChatContext.jsx:232 | socket.on | 'message-deleted' | handleMessageDeleted |
| ../client/src/context/ChatContext.jsx:233 | socket.on | 'channel-deleted' | handleChannelDeleted |
| ../client/src/context/ChatContext.jsx:236 | socket.off | 'new-message' | handleNewMessage |
| ../client/src/context/ChatContext.jsx:237 | socket.off | 'user-typing' | handleUserTyping |
| ../client/src/context/ChatContext.jsx:238 | socket.off | 'user-stop-typing' | handleUserStopTyping |
| ../client/src/context/ChatContext.jsx:239 | socket.off | 'reaction-updated' | handleReactionUpdated |
| ../client/src/context/ChatContext.jsx:240 | socket.off | 'poll-updated' | handlePollUpdated |
| ../client/src/context/ChatContext.jsx:241 | socket.off | 'messages-read' | handleMessagesRead |
| ../client/src/context/ChatContext.jsx:242 | socket.off | 'message-delivered' | handleMessageDelivered |
| ../client/src/context/ChatContext.jsx:243 | socket.off | 'channel-delivered' | handleChannelDelivered |
| ../client/src/context/ChatContext.jsx:244 | socket.off | 'channel-details-changed' | loadChannels |
| ../client/src/context/ChatContext.jsx:245 | socket.off | 'notification-alert' |  |
| ../client/src/context/ChatContext.jsx:246 | socket.off | 'message-deleted' | handleMessageDeleted |
| ../client/src/context/ChatContext.jsx:247 | socket.off | 'channel-deleted' | handleChannelDeleted |
| ../client/src/context/ChatContext.jsx:272 | socket.emit | 'delete-message' | { messageId, channelId: activeChannelId } |
| ../client/src/context/ChatContext.jsx:288 | socket.emit | 'delete-channel' | { channelId } |
| ../client/src/context/ChatContext.jsx:318 | socket.emit | 'send-message' | messageData |
| ../client/src/context/ChatContext.jsx:348 | socket.emit | 'toggle-reaction' | { messageId, emoji, channelId } |
| ../client/src/context/ChatContext.jsx:378 | socket.emit | 'vote-poll' | { messageId, optionIndex, channelId } |
| ../client/src/context/SocketContext.jsx:32 | newSocket.on | 'connect' | () =&gt; { setIsConnected(true); setConnectionState('connected'); } |
| ../client/src/context/SocketContext.jsx:37 | newSocket.on | 'disconnect' | () =&gt; { setIsConnected(false); setConnectionState('disconnected'); } |
| ../client/src/context/SocketContext.jsx:42 | newSocket.on | 'connect_error' | (err) =&gt; { if (err.message.includes('Authentication error')) { logout(); // Token expired or invalid } setConnectionState('disconnected'); } |
| ../client/src/context/SocketContext.jsx:49 | newSocket.on | 'presence-update' | (data) =&gt; { setOnlineUsers(prev =&gt; { const newMap = new Map(prev); newMap.set(data.userId, { status: data.status, lastSeen: data.lastSeen, statusTex… |
| src/components/Chat/MessageInput.jsx:43 | socket.emit | 'typing-start' | { channelId } |
| src/components/Chat/MessageInput.jsx:46 | socket.emit | 'typing-stop' | { channelId } |
| src/components/Chat/MessageInput.jsx:69 | socket.emit | 'typing-stop' | { channelId } |
| src/context/CallContext.jsx:41 | socket.on | 'incoming-call' | handleIncomingCall |
| src/context/CallContext.jsx:42 | socket.on | 'call-accepted' | handleCallAccepted |
| src/context/CallContext.jsx:43 | socket.on | 'call-rejected' | handleCallRejected |
| src/context/CallContext.jsx:44 | socket.on | 'call-ended' | handleCallEnded |
| src/context/CallContext.jsx:47 | socket.off | 'incoming-call' | handleIncomingCall |
| src/context/CallContext.jsx:48 | socket.off | 'call-accepted' | handleCallAccepted |
| src/context/CallContext.jsx:49 | socket.off | 'call-rejected' | handleCallRejected |
| src/context/CallContext.jsx:50 | socket.off | 'call-ended' | handleCallEnded |
| src/context/CallContext.jsx:59 | socket.emit | 'call-user' | { channelId, isVideo: videoMode } |
| src/context/CallContext.jsx:69 | socket.emit | 'accept-call' | { channelId: incomingCall.channelId } |
| src/context/CallContext.jsx:75 | socket.emit | 'reject-call' | { channelId: incomingCall.channelId } |
| src/context/CallContext.jsx:83 | socket.emit | 'end-call' | { channelId: activeCallChannelId } |
| src/context/ChatContext.jsx:63 | socket.emit | 'mark-channel-delivered' | { channelId } |
| src/context/ChatContext.jsx:64 | socket.emit | 'mark-read' | { channelId } |
| src/context/ChatContext.jsx:76 | socket.emit | 'join-channel' | activeChannelId |
| src/context/ChatContext.jsx:90 | socket.emit | 'mark-delivered' | { messageId: msg.id, channelId: msg.channelId } |
| src/context/ChatContext.jsx:98 | socket.emit | 'mark-read' | { channelId: activeChannelId } |
| src/context/ChatContext.jsx:177 | socket.on | 'new-message' | handleNewMessage |
| src/context/ChatContext.jsx:178 | socket.on | 'user-typing' | handleUserTyping |
| src/context/ChatContext.jsx:179 | socket.on | 'user-stop-typing' | handleUserStopTyping |
| src/context/ChatContext.jsx:180 | socket.on | 'reaction-updated' | handleReactionUpdated |
| src/context/ChatContext.jsx:181 | socket.on | 'messages-read' | handleMessagesRead |
| src/context/ChatContext.jsx:182 | socket.on | 'message-deleted' | handleMessageDeleted |
| src/context/ChatContext.jsx:183 | socket.on | 'channel-deleted' | handleChannelDeleted |
| src/context/ChatContext.jsx:184 | socket.on | 'channel-details-changed' | loadChannels |
| src/context/ChatContext.jsx:185 | socket.on | 'notification-alert' | (alert) =&gt; setNotifications((prev) =&gt; [alert, ...prev]) |
| src/context/ChatContext.jsx:190 | socket.off | 'new-message' | handleNewMessage |
| src/context/ChatContext.jsx:191 | socket.off | 'user-typing' | handleUserTyping |
| src/context/ChatContext.jsx:192 | socket.off | 'user-stop-typing' | handleUserStopTyping |
| src/context/ChatContext.jsx:193 | socket.off | 'reaction-updated' | handleReactionUpdated |
| src/context/ChatContext.jsx:194 | socket.off | 'messages-read' | handleMessagesRead |
| src/context/ChatContext.jsx:195 | socket.off | 'message-deleted' | handleMessageDeleted |
| src/context/ChatContext.jsx:196 | socket.off | 'channel-deleted' | handleChannelDeleted |
| src/context/ChatContext.jsx:197 | socket.off | 'channel-details-changed' | loadChannels |
| src/context/ChatContext.jsx:198 | socket.off | 'notification-alert' |  |
| src/context/ChatContext.jsx:222 | socket.emit | 'delete-message' | { messageId, channelId: activeChannelId } |
| src/context/ChatContext.jsx:239 | socket.emit | 'delete-channel' | { channelId } |
| src/context/ChatContext.jsx:268 | socket.emit | 'send-message' | messageData |
| src/context/ChatContext.jsx:300 | socket.emit | 'toggle-reaction' | { messageId, emoji, channelId } |
| src/context/SocketContext.jsx:33 | newSocket.on | 'connect' | () =&gt; { setIsConnected(true); setConnectionState('connected'); } |
| src/context/SocketContext.jsx:38 | newSocket.on | 'disconnect' | () =&gt; { setIsConnected(false); setConnectionState('disconnected'); } |
| src/context/SocketContext.jsx:43 | newSocket.on | 'connect_error' | (err) =&gt; { if (err.message && err.message.includes('Authentication error')) { logout(); } setConnectionState('disconnected'); } |
| src/context/SocketContext.jsx:50 | newSocket.on | 'presence-update' | (data) =&gt; { setOnlineUsers((prev) =&gt; ({ ...prev, [data.userId]: { status: data.status, lastSeen: data.lastSeen, statusText: data.user?.statusText &#… |

## Model evidence

| Schema source | Field or constraint |
| --- | --- |
| ../backend/store.js:1 | const mongoose = require('mongoose'); |
| ../backend/store.js:2 | const bcrypt = require('bcryptjs'); |
| ../backend/store.js:4 | const UserSchema = new mongoose.Schema({ |
| ../backend/store.js:5 | blocked: [{type:mongoose.Schema.Types.ObjectId,ref:'User'}], |
| ../backend/store.js:6 | discoverable: {type:Boolean,default:true}, |
| ../backend/store.js:7 | allowFriends: {type:Boolean,default:true}, |
| ../backend/store.js:8 | allowRequests: {type:Boolean,default:true}, |
| ../backend/store.js:9 | showMutual: {type:Boolean,default:true}, |
| ../backend/store.js:10 | interests: [String], |
| ../backend/store.js:11 | city: {type:String,default:''}, |
| ../backend/store.js:12 | nearbyUntil:Date, |
| ../backend/store.js:13 | circles: [{name:String,status:String,expires:Date,members:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}]}], |
| ../backend/store.js:14 | displayName: { type: String, trim: true, maxlength: 60 }, |
| ../backend/store.js:15 | username: { type: String, required: true, unique: true }, |
| ../backend/store.js:16 | email: { type: String, required: true }, |
| ../backend/store.js:17 | password: { type: String, required: true }, |
| ../backend/store.js:18 | avatar: { type: String, default: '' }, |
| ../backend/store.js:19 | statusText: { type: String, default: 'Available' }, |
| ../backend/store.js:20 | status: { type: String, enum: ['online', 'offline', 'away', 'dnd'], default: 'offline' }, |
| ../backend/store.js:21 | lastSeen: { type: Date, default: Date.now }, |
| ../backend/store.js:22 | friends: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], |
| ../backend/store.js:23 | role: { type: String, enum: ['user', 'moderator', 'admin'], default: 'user' }, |
| ../backend/store.js:24 | isAdmin: { type: Boolean, default: false }, |
| ../backend/store.js:25 | isSuspended: { type: Boolean, default: false }, |
| ../backend/store.js:26 | suspendedAt: { type: Date }, |
| ../backend/store.js:27 | suspendedUntil: { type: Date, default: null }, |
| ../backend/store.js:28 | suspendedReason: { type: String, default: '' }, |
| ../backend/store.js:29 | suspendedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }, |
| ../backend/store.js:30 | warnings: [{ |
| ../backend/store.js:31 | reason: { type: String, required: true }, |
| ../backend/store.js:32 | warnedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:33 | warnedByUsername: { type: String }, |
| ../backend/store.js:34 | warnedAt: { type: Date, default: Date.now }, |
| ../backend/store.js:35 | reportId: { type: mongoose.Schema.Types.ObjectId, ref: 'ModerationReport' } |
| ../backend/store.js:36 | }], |
| ../backend/store.js:37 | warningCount: { type: Number, default: 0 }, |
| ../backend/store.js:38 | appeals: [{ |
| ../backend/store.js:39 | statement: { type: String, required: true }, |
| ../backend/store.js:40 | submittedAt: { type: Date, default: Date.now }, |
| ../backend/store.js:41 | status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }, |
| ../backend/store.js:42 | reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:43 | reviewedAt: { type: Date }, |
| ../backend/store.js:44 | decisionNotes: { type: String, default: '' } |
| ../backend/store.js:45 | }], |
| ../backend/store.js:46 | isDeactivated: { type: Boolean, default: false }, |
| ../backend/store.js:47 | deactivatedAt: { type: Date }, |
| ../backend/store.js:48 | createdAt: { type: Date, default: Date.now } |
| ../backend/store.js:49 | }); |
| ../backend/store.js:51 | const FriendRequestSchema = new mongoose.Schema({ |
| ../backend/store.js:52 | from: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, |
| ../backend/store.js:53 | to: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, |
| ../backend/store.js:54 | createdAt: { type: Date, default: Date.now } |
| ../backend/store.js:55 | }); |
| ../backend/store.js:57 | const ChannelSchema = new mongoose.Schema({ |
| ../backend/store.js:58 | community: {type:String,enum:['public','private'],index:true}, |
| ../backend/store.js:59 | name: { type: String, required: true }, |
| ../backend/store.js:60 | description: { type: String, default: '' }, |
| ../backend/store.js:61 | isGroup: { type: Boolean, default: true }, |
| ../backend/store.js:62 | members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], |
| ../backend/store.js:63 | admins: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], |
| ../backend/store.js:64 | owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:65 | avatar: { type: String, default: '' }, |
| ../backend/store.js:66 | isArchived: { type: Boolean, default: false }, |
| ../backend/store.js:67 | archivedAt: { type: Date }, |
| ../backend/store.js:68 | archivedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:69 | isRestricted: { type: Boolean, default: false }, |
| ../backend/store.js:70 | restrictedReason: { type: String, default: '' }, |
| ../backend/store.js:71 | restrictedAt: { type: Date }, |
| ../backend/store.js:72 | restrictedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:73 | createdAt: { type: Date, default: Date.now }, |
| ../backend/store.js:74 | updatedAt: { type: Date, default: Date.now } |
| ../backend/store.js:75 | }); |
| ../backend/store.js:77 | const MessageSchema = new mongoose.Schema({ |
| ../backend/store.js:78 | conversation: { type: mongoose.Schema.Types.ObjectId, ref: 'Channel', required: true }, |
| ../backend/store.js:79 | sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, |
| ../backend/store.js:80 | content: { type: String, default: '' }, |
| ../backend/store.js:81 | type: { type: String, default: 'text' }, |
| ../backend/store.js:82 | attachments: [{ |
| ../backend/store.js:83 | url: String, |
| ../backend/store.js:84 | fileType: String, |
| ../backend/store.js:85 | fileName: String, |
| ../backend/store.js:86 | fileSize: Number |
| ../backend/store.js:87 | }], |
| ../backend/store.js:88 | replyTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Message', default: null }, |
| ../backend/store.js:89 | replyCount: { type: Number, default: 0 }, |
| ../backend/store.js:90 | quote: { type: Object, default: null }, |
| ../backend/store.js:91 | reactions: { type: Object, default: {} }, |
| ../backend/store.js:92 | deliveredTo: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], |
| ../backend/store.js:93 | readBy: [{ |
| ../backend/store.js:94 | userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:95 | readAt: Date |
| ../backend/store.js:96 | }], |
| ../backend/store.js:97 | isRestricted: { type: Boolean, default: false }, |
| ../backend/store.js:98 | restrictedReason: { type: String, default: '' }, |
| ../backend/store.js:99 | restrictedAt: { type: Date }, |
| ../backend/store.js:100 | restrictedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:101 | createdAt: { type: Date, default: Date.now } |
| ../backend/store.js:102 | }); |
| ../backend/store.js:104 | MessageSchema.index({ content: 'text' }); |
| ../backend/store.js:105 | MessageSchema.index({ conversation: 1, createdAt: -1 }); |
| ../backend/store.js:106 | MessageSchema.index({ sender: 1, createdAt: -1 }); |
| ../backend/store.js:107 | ChannelSchema.index({ members: 1, updatedAt: -1 }); |
| ../backend/store.js:108 | ChannelSchema.index({ createdAt: -1 }); |
| ../backend/store.js:109 | UserSchema.index({ createdAt: -1 }); |
| ../backend/store.js:110 | UserSchema.index({ lastSeen: -1 }); |
| ../backend/store.js:112 | // ─── Admin Models ──────────────────────────────────────────────────────────── |
| ../backend/store.js:114 | const AuditLogSchema = new mongoose.Schema({ |
| ../backend/store.js:115 | actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, |
| ../backend/store.js:116 | actorUsername: { type: String, required: true }, |
| ../backend/store.js:117 | action: { type: String, required: true }, // e.g. 'USER_SUSPENDED', 'ROLE_CHANGED' |
| ../backend/store.js:118 | targetType: { type: String }, // 'user', 'channel', 'message', 'report', 'setting' |
| ../backend/store.js:119 | targetId: { type: String }, |
| ../backend/store.js:120 | targetLabel: { type: String }, |
| ../backend/store.js:121 | reason: { type: String, default: '' }, |
| ../backend/store.js:122 | result: { type: String, enum: ['success', 'failure'], default: 'success' }, |
| ../backend/store.js:123 | meta: { type: Object, default: {} }, // extra safe metadata, no secrets |
| ../backend/store.js:124 | createdAt: { type: Date, default: Date.now } |
| ../backend/store.js:125 | }); |
| ../backend/store.js:126 | AuditLogSchema.index({ actor: 1, createdAt: -1 }); |
| ../backend/store.js:127 | AuditLogSchema.index({ action: 1, createdAt: -1 }); |
| ../backend/store.js:128 | AuditLogSchema.index({ createdAt: -1 }); |
| ../backend/store.js:130 | const ModerationReportSchema = new mongoose.Schema({ |
| ../backend/store.js:131 | reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, |
| ../backend/store.js:132 | targetType: { type: String, enum: ['user', 'message', 'channel'], default: 'user' }, |
| ../backend/store.js:133 | reportedUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:134 | reportedChannel: { type: mongoose.Schema.Types.ObjectId, ref: 'Channel' }, |
| ../backend/store.js:135 | reportedMessage: { type: mongoose.Schema.Types.ObjectId, ref: 'Message' }, |
| ../backend/store.js:136 | category: { type: String, enum: ['spam','harassment','impersonation','threats','inappropriate','malicious_links','suspicious','other'], default: 'other' }, |
| ../backend/store.js:137 | description: { type: String, default: '' }, |
| ../backend/store.js:138 | status: { type: String, enum: ['pending', 'open', 'under_review', 'resolved', 'dismissed', 'appealed'], default: 'pending' }, |
| ../backend/store.js:139 | priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' }, |
| ../backend/store.js:140 | actionTaken: { type: String, enum: ['none', 'warning_issued', 'account_suspended', 'content_restricted', 'channel_restricted', 'dismissed_no_violation', 'other'], default: 'none' }, |
| ../backend/store.js:141 | assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:142 | assignedUsername:{ type: String, default: '' }, |
| ../backend/store.js:143 | resolution: { type: String, default: '' }, |
| ../backend/store.js:144 | resolvedAt: { type: Date }, |
| ../backend/store.js:145 | resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:146 | notes: { type: String, default: '' }, |
| ../backend/store.js:147 | snapshot: { type: Object, default: null }, // safe context captured at report creation |
| ../backend/store.js:148 | createdAt: { type: Date, default: Date.now }, |
| ../backend/store.js:149 | updatedAt: { type: Date, default: Date.now } |
| ../backend/store.js:150 | }); |
| ../backend/store.js:151 | ModerationReportSchema.index({ status: 1, createdAt: -1 }); |
| ../backend/store.js:152 | ModerationReportSchema.index({ targetType: 1, createdAt: -1 }); |
| ../backend/store.js:153 | ModerationReportSchema.index({ reportedBy: 1 }); |
| ../backend/store.js:154 | ModerationReportSchema.index({ reportedUser: 1 }); |
| ../backend/store.js:156 | const AnnouncementSchema = new mongoose.Schema({ |
| ../backend/store.js:157 | title: { type: String, required: true }, |
| ../backend/store.js:158 | content: { type: String, required: true }, |
| ../backend/store.js:159 | category: { type: String, enum: ['general','maintenance','security','feature','incident'], default: 'general' }, |
| ../backend/store.js:160 | status: { type: String, enum: ['draft','published','archived'], default: 'draft' }, |
| ../backend/store.js:161 | priority: { type: String, enum: ['low','normal','high','urgent'], default: 'normal' }, |
| ../backend/store.js:162 | isDismissible: { type: Boolean, default: true }, |
| ../backend/store.js:163 | author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, |
| ../backend/store.js:164 | authorUsername: { type: String }, |
| ../backend/store.js:165 | publishedAt: { type: Date }, |
| ../backend/store.js:166 | expiresAt: { type: Date }, |
| ../backend/store.js:167 | createdAt: { type: Date, default: Date.now }, |
| ../backend/store.js:168 | updatedAt: { type: Date, default: Date.now } |
| ../backend/store.js:169 | }); |
| ../backend/store.js:170 | AnnouncementSchema.index({ status: 1, publishedAt: -1 }); |
| ../backend/store.js:172 | const PlatformSettingSchema = new mongoose.Schema({ |
| ../backend/store.js:173 | key: { type: String, required: true, unique: true }, |
| ../backend/store.js:174 | value: { type: mongoose.Schema.Types.Mixed }, |
| ../backend/store.js:175 | description: { type: String, default: '' }, |
| ../backend/store.js:176 | updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:177 | updatedAt: { type: Date, default: Date.now } |
| ../backend/store.js:178 | }); |
| ../backend/store.js:180 | const MediaUploadSchema = new mongoose.Schema({ |
| ../backend/store.js:181 | publicId: { type: String }, |
| ../backend/store.js:182 | url: { type: String, required: true }, |
| ../backend/store.js:183 | fileName: { type: String, default: 'file' }, |
| ../backend/store.js:184 | fileSize: { type: Number, default: 0 }, |
| ../backend/store.js:185 | fileType: { type: String, enum: ['image', 'video', 'audio', 'document', 'raw'], default: 'document' }, |
| ../backend/store.js:186 | mimeType: { type: String, default: '' }, |
| ../backend/store.js:187 | uploader: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, |
| ../backend/store.js:188 | uploaderUsername: { type: String, default: 'unknown' }, |
| ../backend/store.js:189 | messageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Message' }, |
| ../backend/store.js:190 | channelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Channel' }, |
| ../backend/store.js:191 | usageType: { type: String, enum: ['message_attachment', 'user_avatar', 'channel_avatar', 'unlinked', 'orphan'], default: 'unlinked' }, |
| ../backend/store.js:192 | isOrphan: { type: Boolean, default: false }, |
| ../backend/store.js:193 | createdAt: { type: Date, default: Date.now }, |
| ../backend/store.js:194 | updatedAt: { type: Date, default: Date.now } |
| ../backend/store.js:195 | }); |
| ../backend/store.js:196 | MediaUploadSchema.index({ uploader: 1, createdAt: -1 }); |
| ../backend/store.js:197 | MediaUploadSchema.index({ usageType: 1 }); |
| ../backend/store.js:198 | MediaUploadSchema.index({ url: 1 }); |
| ../backend/store.js:199 | MediaUploadSchema.index({ isOrphan: 1 }); |
| ../backend/store.js:201 | const UserModel = mongoose.model('User', UserSchema); |
| ../backend/social.js:1 | const { UserModel: User, ChannelModel: Channel } = require('./store'); |
| ../backend/social.js:2 | const mongoose = require('mongoose'); |
| ../backend/social.js:3 | const objectId = mongoose.Schema.Types.ObjectId; |
| ../backend/social.js:4 | const request = new mongoose.Schema({ |
| ../backend/social.js:5 | pair: { type: String, unique: true }, |
| ../backend/social.js:6 | from: { type: objectId, ref: User.modelName, required: true }, |
| ../backend/social.js:7 | to: { type: objectId, ref: User.modelName, required: true }, |
| ../backend/social.js:8 | intro: { type: String, maxlength: 400 }, |
| ../backend/social.js:9 | createdAt: { type: Date, default: Date.now }, |
| ../backend/social.js:10 | }); |
