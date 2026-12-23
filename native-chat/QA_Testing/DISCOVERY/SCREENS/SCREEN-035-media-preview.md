# SCREEN-035 · Media preview

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Media preview

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Open supported attachment → preview or download → close. External HTTPS handling is delegated to host.

**Evidence** ../client/src/components/UI/MediaPreviewModal.jsx:1–353. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-035, FLOW-077 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-032 MediaPreviewModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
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

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/UI/MediaPreviewModal.jsx:19 | [zoom, setZoom] | useState(1) |
| ../client/src/components/UI/MediaPreviewModal.jsx:20 | [isDownloading, setIsDownloading] | useState(false) |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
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

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/UI/MediaPreviewModal.jsx:51 | fetch(url) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-040

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
