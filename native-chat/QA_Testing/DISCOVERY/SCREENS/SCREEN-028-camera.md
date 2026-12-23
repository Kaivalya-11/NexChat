# SCREEN-028 · Camera

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Camera

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Attachment menu → Camera → allow capture, capture or dismiss. Test missing media devices and denial.

**Evidence** ../client/src/components/Chat/CameraModal.jsx:1–139. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-028, FLOW-077 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-005 CameraModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-037 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:82 | button | "Switch Camera" | onClick={() =&gt; setFacingMode(prev =&gt; prev === 'user' ? 'environment' : 'user')} | !capturedImage |
| ELEMENT-038 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:91 | button | "Close camera modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-039 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:108 | video | "Camera preview" | implicit or delegated | !capturedImage / !cameraErr |
| ELEMENT-040 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:122 | button | Retake | onClick={() =&gt; setCapturedImage(null)} | capturedImage / disabled={isUploading} |
| ELEMENT-041 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:125 | button | {isUploading ? 'Uploading...' : 'Attach Photo'} | onClick={uploadPhoto} | capturedImage / disabled={isUploading} |
| ELEMENT-042 | COMP-005 | 028 | ../client/src/components/Chat/CameraModal.jsx:130 | button | Capture Photo | onClick={snapPhoto} | !capturedImage / disabled={!!cameraErr} |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Chat/CameraModal.jsx:9 | [cameraStream, setCameraStream] | useState(null) |
| ../client/src/components/Chat/CameraModal.jsx:10 | [capturedImage, setCapturedImage] | useState(null) |
| ../client/src/components/Chat/CameraModal.jsx:11 | [cameraErr, setCameraErr] | useState('') |
| ../client/src/components/Chat/CameraModal.jsx:12 | [isUploading, setIsUploading] | useState(false) |
| ../client/src/components/Chat/CameraModal.jsx:13 | [facingMode, setFacingMode] | useState('user') |

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Chat/CameraModal.jsx:28 | .catch(err =&gt; { |
| ../client/src/components/Chat/CameraModal.jsx:59 | } catch (err) { |
| ../client/src/components/Chat/CameraModal.jsx:126 | {isUploading ? 'Uploading...' : 'Attach Photo'} |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |
| ../client/src/components/Chat/CameraModal.jsx:54 | fetch(capturedImage) |
| ../client/src/components/Chat/CameraModal.jsx:57 | api.uploadFile(token, file) |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-040, API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
