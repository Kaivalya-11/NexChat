# SCREEN-055 · Legacy route index

Source only, runtime blocked · Native fallback · Android target, iOS not exercised.

**Path** /

**Access** Bootstrap, token state unresolved

**Entry, behavior and exit** Fallback only. Loading → replace /chat or /login based on stored token.

**Evidence** src/app/index.jsx:1–42, app/index.jsx:1–2, src/app/_layout.jsx:1–38. Paths relative to native-chat. See [mobile overrides](../00_PROJECT_AND_BUILD.md) and [source snapshot](../../EVIDENCE/discovery/sources.md).

**Workflows** FLOW-055 · [journeys](../05_WORKFLOWS.md)

## Components and controls

COMP-061 RootLayout, COMP-062 LegacyLayout, COMP-064 IndexScreen

No independently bound JSX controls isolated. Check parent handlers.

Each source block can cover sibling branches. Match the guard to the current state before testing. See [definitions](../03_COMPONENT_AND_INPUT_INVENTORY.md).

## Inputs, defaults and forms

No explicit input declaration mapped here. Nested surfaces have separate records.

| Source | State | Default or options |
| --- | --- | --- |

## Loading, errors, validation and duplicate protection

View state is React-managed. Server changes require a successful response or refresh. No durable draft guarantee. Unknown unless a guard or state branch below establishes behavior. No server idempotency assumed.

| Source | Source branch |
| --- | --- |
| src/app/index.jsx:11 | if (!loading && token) { |
| src/app/index.jsx:13 | } else if (!loading && !token) { |
| src/app/index.jsx:18 | if (loading) { |

## Integration evidence

Native layout. Verify hardware back, keyboard avoidance, activity indicators, safe areas and native alerts independently.

| Trigger location | Call or event |
| --- | --- |
| src/app/index.jsx:12 | router.replace('/chat') |
| src/app/index.jsx:14 | router.replace('/login') |

[API families](../04_API_AND_DATA_FLOW.md) for follow-up, not a claim every endpoint fires here. API-001, API-002, API-003, API-004, API-005, API-006

Runtime outcomes, accessibility tree, permission grants and backend records remain unobserved. [Limitations](../06_DISCOVERY_GAPS.md).
