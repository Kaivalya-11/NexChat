# SCREEN-030 · Create poll

Source only, runtime blocked · Mobile WebView · Android target, iOS not exercised.

**Path** WebView → Create poll

**Access** Signed-in branch. Eligibility also depends on the guards below.

**Entry, behavior and exit** Attachment menu → Poll → question and options → submit or close. Observe validation before attempting a synthetic send.

**Evidence** ../client/src/components/Chat/PollModal.jsx:1–123. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-030, FLOW-078 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-013 PollModal

| Element | Component | Screen suffixes | Source | Kind | Label or expression | Handler or visible action | Local conditions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ELEMENT-111 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:39 | button | "Close poll modal" | onClick={onClose} | No explicit local guard identified |
| ELEMENT-112 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:44 | form | form | onSubmit={handleSubmit} | No explicit local guard identified |
| ELEMENT-113 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:49 | input | "Poll question" | onChange={e =&gt; setPollQuestion(e.target.value)} | No explicit local guard identified |
| ELEMENT-114 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:66 | input | {`Option ${i + 1}`} | onChange={e =&gt; { const next = [...pollOptions]; next[i] = e.target.value; setPollOptions(next); }} | each pollOptions.map |
| ELEMENT-115 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:79 | button | {`Remove option ${i + 1}`} | onClick={() =&gt; setPollOptions(pollOptions.filter((_, idx) =&gt; idx !== i))} | pollOptions.length &gt; 2 / each pollOptions.map |
| ELEMENT-116 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:87 | button | Add Option | onClick={() =&gt; setPollOptions([...pollOptions, ''])} | pollOptions.length &lt; 10 |
| ELEMENT-117 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:98 | input | "allowMultiple" | onChange={e =&gt; setAllowMultiple(e.target.checked)} | No explicit local guard identified |
| ELEMENT-118 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:111 | button | Cancel | onClick={onClose} | No explicit local guard identified |
| ELEMENT-119 | COMP-013 | 030 | ../client/src/components/Chat/PollModal.jsx:114 | button | Create Poll | type="submit" | No explicit local guard identified |

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

| Input | Element | Screen suffixes | Source | Label | Binding and constraints | Change or submit | Guard | Payload and storage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INPUT-012 | ELEMENT-113 | 030 | ../client/src/components/Chat/PollModal.jsx:49 | "Poll question" | type="text" placeholder="Ask a question..." value={pollQuestion} | onChange={e =&gt; setPollQuestion(e.target.value)} | No explicit local guard identified | Trimmed question → poll message. Blank disallowed. |
| INPUT-013 | ELEMENT-114 | 030 | ../client/src/components/Chat/PollModal.jsx:66 | {`Option ${i + 1}`} | type="text" placeholder={`Option ${i + 1}`} value={opt} | onChange={e =&gt; { const next = [...pollOptions]; next[i] = e.target.value; setPollOptions(next); }} | each pollOptions.map | Trim and filter blank options. At least two valid choices. UI caps at ten. |
| INPUT-014 | ELEMENT-117 | 030 | ../client/src/components/Chat/PollModal.jsx:98 | "allowMultiple" | type="checkbox" checked={allowMultiple} | onChange={e =&gt; setAllowMultiple(e.target.checked)} | No explicit local guard identified | Multiple-choice flag → poll data. Verify serialization in send-message. |

| Source | State | Default or options |
| --- | --- | --- |
| ../client/src/components/Chat/PollModal.jsx:5 | [pollQuestion, setPollQuestion] | useState('') |
| ../client/src/components/Chat/PollModal.jsx:6 | [pollOptions, setPollOptions] | useState(['', '']) |
| ../client/src/components/Chat/PollModal.jsx:7 | [allowMultiple, setAllowMultiple] | useState(false) |

## Loading, errors, validation and duplicate protection

Session context and realtime updates. Recheck on reconnect. Do not infer queued writes. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| ../client/src/components/Chat/PollModal.jsx:10 | e.preventDefault(); |
| ../client/src/components/Chat/PollModal.jsx:11 | const validOpts = pollOptions.map(o =&gt; o.trim()).filter(Boolean); |
| ../client/src/components/Chat/PollModal.jsx:12 | if (!pollQuestion.trim() &#124;&#124; validOpts.length &lt; 2) { |
| ../client/src/components/Chat/PollModal.jsx:18 | question: pollQuestion.trim(), |
| ../client/src/components/Chat/PollModal.jsx:78 | {pollOptions.length &gt; 2 && ( |
| ../client/src/components/Chat/PollModal.jsx:86 | {pollOptions.length &lt; 10 && ( |

## Integration evidence

Native safe-area WebView, portrait and Android resize. Verify keyboard occlusion, long content, focus, touch targets and dismissal using mobile-web/phone.css, screens.css, social.css and conversation.css. Labels below may be icon titles or expressions rather than accessible names.

| Trigger location | Call or event |
| --- | --- |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-048, API-049, API-050, API-051, API-052, API-053, API-054, API-055, API-056, API-057, API-058, API-059, API-060, API-061

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
