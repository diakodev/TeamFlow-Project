# TeamFlow — Task Feature Context

## Feature Goal

The Task feature provides the core unit of work in TeamFlow.

Its goal is to allow a user to create, view, update, delete, reorder, and move Tasks within the workflow represented by Columns.

A Task always belongs to exactly one Column.

A Task does not have an independent workflow `status`. Its current Column represents its workflow state.

This feature must remain limited to Task behavior and must not introduce unrelated project-management capabilities.

---

## User Capabilities

The user can:

- Create a Task inside a specific Column.
- View Task information.
- Edit Task information.
- Delete a Task.
- Reorder Tasks inside the same Column.
- Move a Task between Columns that belong to the same Board.
- Set or remove an optional Description.
- Set or remove an optional Due Date.
- Set or remove an optional Priority.

### Task Fields

A Task supports:

- `Title`
- `Description`
- `Due Date`
- `Priority`

Rules:

- `Title` is required.
- `Title` must contain at least one non-whitespace character.
- `Title` must not exceed 200 characters.
- `Description` is optional.
- `Description` is plain text.
- `Description` must not exceed 5,000 characters.
- `Due Date` is optional.
- `Due Date` represents a calendar date only.
- `Priority` is optional.
- Allowed Priority values are:
  - `Low`
  - `Medium`
  - `High`
- No default Priority is assigned.
- A past Due Date is allowed.
- Priority does not automatically change Task ordering.

### Task Card

The Task Card displays:

- Title
- Priority, when available
- Due Date, when available

Description is not displayed as primary Task Card content.

### Task Details

Selecting a Task opens its details in a **Modal**.

The Task details Modal is used to:

- View Task details.
- Edit Task fields.
- Delete the Task.

The Modal must follow the shared UI, accessibility, form, loading, and error-state rules defined in `ui.md`.

---

## Drag & Drop Capabilities

### Reorder Within the Same Column

The user can reorder Tasks inside the same Column using Drag & Drop.

Rules:

- The resulting order must be persisted.
- The same order must remain after page refresh.
- Reordering a Task does not change its Column.

### Move Between Columns

The user can drag a Task from one Column to another.

Rules:

- The source and destination Columns must belong to the same Board.
- Moving a Task changes its Column relationship.
- Moving a Task changes its workflow state because workflow state is derived from Column membership.
- Moving a Task also updates its position within the destination Column.
- The resulting Column and position must persist after page refresh.

### Drag & Drop Interaction

Drag & Drop must support:

- Pointer-based interaction.
- Touch interaction on supported mobile and tablet devices.
- Keyboard-accessible movement or reordering so Drag & Drop is not the only accessible interaction method.

### Optimistic Update

Task reordering and movement should use an optimistic interaction model.

Behavior:

1. The UI updates immediately after the user completes the Drag & Drop action.
2. The persistence request is sent through the Task server-state flow.
3. If the request succeeds, the optimistic state becomes the persisted state.
4. If the request fails, the Task must return to its previous persisted Column and position.
5. The failure must be presented using the Task feature error-state pattern.

The UI must not leave the Task in an unpersisted position after a failed operation.

---

## CRUD Feature

### Create Task

Task creation is performed **inline inside a Column**.

The inline create flow focuses on creating the Task by Title.

Rules:

- The user must provide a valid Title.
- A Task is created inside the Column where the inline create action is used.
- A Task cannot be created without a Column.
- A newly created Task is appended to the end of the selected Column.
- Description, Due Date, and Priority are optional and are not required for initial creation.
- Additional Task fields can be managed after creation through the Task details Modal.
- Duplicate submissions must be prevented while creation is pending.

Frontend form handling must use:

- React Hook Form
- Yup

The inline creation form must follow the validation behavior defined in `ui.md`.

### Read Task

The user can view Task information through the Task details Modal.

The view must expose:

- Title
- Description, when available
- Due Date, when available
- Priority, when available

Displayed information must match the latest successfully persisted Task state.

### Update Task

The user can update a Task through the Task details Modal.

Editable fields:

- Title
- Description
- Due Date
- Priority

Rules:

- All Task validation rules also apply during update.
- Description can be cleared.
- Due Date can be removed.
- Priority can be removed.
- No default Priority is introduced when Priority is removed.
- Saved changes must persist after page refresh.
- Duplicate update submissions must be prevented while the update is pending.

Frontend form handling must use:

- React Hook Form
- Yup

### Delete Task

The user can permanently delete a Task from the Task details Modal.

Rules:

- Deletion requires explicit confirmation.
- The confirmation must clearly indicate that the Task will be deleted.
- After confirmation, deletion is permanent.
- The deleted Task must no longer appear in its Column.
- The deleted Task must not return after page refresh.
- Undo, Restore, Trash, and Archive are not part of the Task feature.

---

## Task Feature State Rules

### Server State

Task server state must use TanStack Query.

Task Queries and Mutations must be managed inside Task custom hooks.

Components and Pages must consume those custom hooks and must not create TanStack Query Queries or Mutations directly.

### Client State

Local Task UI state may use React State.

Redux may be used only when Task-related client state genuinely needs to be shared beyond the local UI scope.

Server State must not be duplicated into Redux.

---

## Task Feature UI Rules

- Task UI must follow a mobile-first approach.
- Tailwind standard breakpoints must be used.
- Initial Task content loading must use Skeleton UI.
- Task-specific Skeletons should approximately represent the Task Card structure.
- Validation errors must appear near the related field.
- Server or mutation errors must appear close to the affected Task interaction.
- User-entered form values must not be unnecessarily cleared after server errors.
- Task components must not contain business logic.
- Task components must not call APIs directly.
- Task components must not create TanStack Query Queries or Mutations directly.
- Task-specific business logic must remain outside presentation components according to the project architecture.
