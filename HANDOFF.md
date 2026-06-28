# Handoff – Task Tracker Demo Bug

## Planted Bug

| Field | Value |
|-------|-------|
| **File** | `src/shared/sort.ts` |
| **Line** | 6 |
| **Description** | The sort comparator uses `a.dueDate.split('-')[2].localeCompare(b.dueDate.split('-')[2])` — it compares only the **day portion** (DD) of ISO date strings instead of the full date, causing incorrect ordering when tasks span different months. |

## Failing Test

| Field | Value |
|-------|-------|
| **Test name** | `sorts tasks by due date ascending` |
| **File** | `src/__tests__/sort.test.ts` |
| **Suite** | `sortByDueDateAsc` |

## Commands

| Action | Command |
|--------|---------|
| **Reproduce (run failing test)** | `npm test -- --reporter=verbose` |
| **Run tests** | `npm test` |
| **Dev server** | `npm run dev` |

## Default Branch

`main`
