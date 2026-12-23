# SCREEN-039 · Voice and video calls

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Voice and video calls

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Eligible chat action or incoming signaling → ringing → accept or reject → in-call media controls → end. Requires two permitted accounts and media access.

**Evidence** ../client/src/components/Chat/VideoCallModal.jsx:1–405, ../client/src/context/CallContext.jsx:1–438. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-039, FLOW-080 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-015 VideoStream, COMP-016 VideoCallModal, COMP-036 CallProvider

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-121 | COMP-015 | 039 | ../client/src/components/Chat/VideoCallModal.jsx:44 | video | {isLocal ? "Your video stream" : `${username}'s video stream`} | implicit or delegated | hasVideoTrack |
| ELEMENT-122 | COMP-016 | 039, 064 | ../client/src/components/Chat/VideoCallModal.jsx:160 | button | "Decline incoming call" | onClick={declineCall} | No explicit local guard identified |
| ELEMENT-123 | COMP-016 | 039, 064 | ../client/src/components/Chat/VideoCallModal.jsx:180 | button | "Accept incoming call" | onClick={acceptCall} | No explicit local guard identified |
| ELEMENT-124 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:226 | button | "Expand video call from picture-in-picture" | onClick={() =&gt; setIsMinimized(false)} | No explicit local guard identified |
| ELEMENT-125 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:260 | button | "Minimize video call to picture-in-picture" | onClick={() =&gt; setIsMinimized(true)} | No explicit local guard identified |
| ELEMENT-126 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:314 | button | {isMicMuted ? 'Unmute Microphone' : 'Mute Microphone'} | onClick={toggleMic} | No explicit local guard identified |
| ELEMENT-127 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:335 | button | {isCameraOff ? 'Turn Camera On' : 'Turn Camera Off'} | onClick={toggleCamera} | No explicit local guard identified |
| ELEMENT-128 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:356 | button | {isScreenSharing ? 'Stop Screen Share' : 'Share Screen'} | onClick={toggleScreenShare} | No explicit local guard identified |
| ELEMENT-129 | COMP-016 | 039, 065 | ../client/src/components/Chat/VideoCallModal.jsx:377 | button | "End Call" | onClick={endCall} | No explicit local guard identified |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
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

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/context/CallContext.jsx:56 | } catch (e) {} |
| ../client/src/context/CallContext.jsx:67 | try { pc.close(); } catch (e) {} |
| ../client/src/context/CallContext.jsx:153 | } catch (err) { |
| ../client/src/context/CallContext.jsx:191 | } catch (err) { |
| ../client/src/context/CallContext.jsx:255 | } catch (err) { |
| ../client/src/context/CallContext.jsx:294 | } catch (err) { |
| ../client/src/context/CallContext.jsx:353 | } catch (err) { |
| ../client/src/context/CallContext.jsx:387 | } catch (e) { |
| ../client/src/context/CallContext.jsx:405 | } catch (e) { |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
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

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
