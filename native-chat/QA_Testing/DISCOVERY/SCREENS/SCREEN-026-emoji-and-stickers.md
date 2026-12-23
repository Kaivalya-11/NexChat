# SCREEN-026 · Emoji and stickers

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Emoji and stickers

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Attachment menu → emoji inserts into draft or sticker action sends. Dismiss picker to resume. Standalone emoji button hidden by mobile CSS.

**Evidence** ../client/src/components/Chat/MessageInput.jsx:411–549. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-026 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-009 MessageInput

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-065 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:429 | button | "Close sticker picker" | onClick={() =&gt; setShowStickerPicker(false)} | showStickerPicker |
| ELEMENT-066 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:435 | button | {`Send ${s.name} sticker`} | onClick={() =&gt; handleSendSticker(s.url)} | each STICKERS.map / showStickerPicker |
| ELEMENT-067 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:470 | input | input | onChange={handleFileChange} | No explicit local guard identified |
| ELEMENT-068 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:478 | textarea | {isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} | onChange={handleTyping} onKeyDown={(e) =&gt; { const enterToSend = typeof window !== 'undefined' ? localStorage.getItem('nexchat_enter_to_send') !== 'false' : true; if (enterToSend) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); } } else { if (e.key === 'Enter' && (e.ctrlKey &#124;&#124; e.metaKey)) { e.preventDefault(); handleSend(e); } } }} | disabled={isUploading &#124;&#124; isRecording} |
| ELEMENT-069 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:519 | button | "Add emoji" | onClick={() =&gt; setShowEmojiPicker(!showEmojiPicker)} | No explicit local guard identified |
| ELEMENT-070 | COMP-009 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:530 | div | div | onClick={() =&gt; setShowEmojiPicker(false)} | showEmojiPicker |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-010 | ELEMENT-067 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:470 | input | type="file" multiple=true | onChange={handleFileChange} | No explicit local guard identified | Selected file(s) → multipart upload → attachment metadata. Server ceiling 50 MiB and feature gate, upload.js:19–31. |
| INPUT-011 | ELEMENT-068 | 023, 026, 034 | ../client/src/components/Chat/MessageInput.jsx:478 | {isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} | placeholder={isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} value={content} | onChange={handleTyping} onKeyDown={(e) =&gt; { const enterToSend = typeof window !== 'undefined' ? localStorage.getItem('nexchat_enter_to_send') !== 'false' : true; if (enterToSend) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); } } else { if (e.key === 'Enter' && (e.ctrlKey &#124;&#124; e.metaKey)) { e.preventDefault(); handleSend(e); } } }} | disabled={isUploading &#124;&#124; isRecording} | Trimmed content → send-message.content → Message.content. Requires content or media. Draft cleared before send, MessageInput.jsx:99–121. |

| Source | State | Default or options |
| --- | --- | --- |

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Chat/MessageInput.jsx:486 | e.preventDefault(); |
| ../client/src/components/Chat/MessageInput.jsx:491 | e.preventDefault(); |
| ../client/src/components/Chat/MessageInput.jsx:496 | placeholder={isUploading ? "Uploading..." : isRecording ? "Recording voice note..." : "Type a message..."} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Chat/MessageInput.jsx:483 | localStorage.getItem('nexchat_enter_to_send') |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
