# TeamFlow — Requirements

## Functional Requirements

### Authentication

#### FR-AUTH-001 — User Registration

The system shall allow a new user to create an account using:

- Username
- Email address
- Password

Implementation requirements:

- Username is required.
- Email is required.
- Password is required.
- Username must be unique.
- Email must be unique.
- Email must use a valid email format.
- Password must never be stored in plain text.
- Registration must fail if the username or email is already registered.
- After successful registration, the user shall be able to authenticate using either the username or email together with the password.

#### FR-AUTH-002 — Login with Email

The system shall allow a registered user to log in using:

- Email address
- Password

The system shall authenticate the submitted credentials and create an authenticated session only when they are valid.

#### FR-AUTH-003 — Login with Username

The system shall allow a registered user to log in using:

- Username
- Password

The system shall authenticate the submitted credentials and create an authenticated session only when they are valid.

#### FR-AUTH-004 — Invalid Login

If the submitted email, username, or password is invalid:

- Authentication shall fail.
- No authenticated session shall be created.
- The system shall display a generic authentication error.
- The error message shall not reveal whether the username, email, or password was incorrect.

#### FR-AUTH-005 — Logout

The system shall allow an authenticated user to log out.

After logout:

- The current authenticated session shall become invalid.
- Protected application pages shall no longer be accessible through that session.

### User Account

#### FR-USER-001 — View Account Information

An authenticated user shall be able to view:

- Username
- Email address

#### FR-USER-002 — Update Username

An authenticated user shall be able to change their username.

Rules:

- The new username is required.
- The new username must remain unique.
- The update shall fail if another account already uses the requested username.

#### FR-USER-003 — Update Email

An authenticated user shall be able to change their email address.

Rules:

- The new email is required.
- The new email must use a valid email format.
- The new email must remain unique.
- The update shall fail if another account already uses the requested email.

#### FR-USER-004 — Update Password

An authenticated user shall be able to change their password.

Rules:

- The current password is required.
- The new password replaces the previous password only after validation.
- The new password must be securely hashed.

### Board Management

#### FR-BOARD-001 — Create Board

An authenticated user shall be able to create a Board.

A Board contains:

- A required title

Rules:

- The title must not be empty after trimming whitespace.
- The creator becomes the sole owner.
- A new Board starts without predefined Columns.
- The Board appears in the owner's Board list.

#### FR-BOARD-002 — View Board List

A user shall only see Boards owned by that user.

#### FR-BOARD-003 — View Board

The Board view shall display:

- Board title
- Columns
- Tasks inside each Column
- Persisted Column order
- Persisted Task order

#### FR-BOARD-004 — Edit Board

The owner may change a Board title.

The title must be valid and changes must persist after refresh.

#### FR-BOARD-005 — Delete Board

The owner may permanently delete a Board.

The UI must request confirmation before deletion.

Deleting a Board shall also delete:

- Its Columns
- All Tasks contained in those Columns

Deletion is permanent.

#### FR-BOARD-006 — Board Authorization

Users shall not be able to view, edit, delete, or manage Boards owned by other users.

Authorization must be enforced server-side.

### Column Management

#### FR-COLUMN-001 — Create Column

The Board owner may create a Column.

A Column contains:

- Required title
- Persisted position

A new Column is appended to the end of the Board.

#### FR-COLUMN-002 — Rename Column

The owner may rename a Column.

The title must not be empty after trimming whitespace.

#### FR-COLUMN-003 — Delete Column

Deleting a Column requires confirmation.

After confirmation:

- The Column is permanently deleted.
- All Tasks inside it are permanently deleted.

#### FR-COLUMN-004 — Reorder Columns

Columns can be reordered using Drag and Drop.

The resulting order:

- Must be persisted immediately after successful saving.
- Must survive page refresh.
- Must not modify the Tasks inside the Columns.

### Task Management

#### FR-TASK-001 — Create Task

A Task must always be created inside a specific Column.

Supported fields:

- Title
- Description
- Due Date
- Priority

Rules:

- Title is required.
- Other fields are optional.
- A Task cannot exist without a Column.
- New Tasks are appended to the end of the Column.

#### FR-TASK-002 — Task Title

A Task title:

- Is required.
- Must contain a non-whitespace character.
- Has a maximum length of 200 characters.

#### FR-TASK-003 — Task Description

Description:

- Is optional.
- Uses Plain Text.
- Has a maximum length of 5,000 characters.

Markdown and Rich Text are outside the current requirement.

#### FR-TASK-004 — Task Due Date

Due Date:

- Is optional.
- Represents a calendar date only.
- Does not contain time or timezone.
- Uses `YYYY-MM-DD` when stored or exchanged through an API.

#### FR-TASK-005 — Task Priority

Priority is optional.

Allowed values:

- `Low`
- `Medium`
- `High`

No default Priority shall be automatically assigned.

#### FR-TASK-006 — View Task

The owner shall be able to view:

- Title
- Description
- Due Date
- Priority

#### FR-TASK-007 — Edit Task

The owner may edit all supported Task fields.

All validation rules also apply during editing.

#### FR-TASK-008 — Delete Task

Task deletion:

- Requires confirmation.
- Is permanent.
- Removes the Task from its Column.

#### FR-TASK-009 — Reorder Tasks Within a Column

Tasks may be reordered through Drag and Drop.

The resulting order must persist after refresh.

#### FR-TASK-010 — Move Task Between Columns

Tasks may be moved between Columns using Drag and Drop.

Moving a Task:

- Changes its Column association.
- Represents its workflow status change.
- Must persist the destination and position.
- Must survive page refresh.

A Task shall not have a separate workflow `status` field.

### Ordering and Persistence

#### FR-ORDER-001 — Persist Column Order

Every Column's position within its Board shall be persisted.

#### FR-ORDER-002 — Persist Task Order

Every Task's position within its Column shall be persisted.

#### FR-ORDER-003 — Consistent Order

After moving an item:

- Ordering must remain internally consistent.
- Visible order must match the user's last successful action.

### Authorization and Ownership

#### FR-AUTHZ-001 — Board Ownership

Each Board has exactly one owner: its creator.

Ownership cannot be transferred.

#### FR-AUTHZ-002 — No Collaboration

The current version does not support:

- Invitations
- Shared ownership
- Board members
- Guests
- Roles
- Board permission management

#### FR-AUTHZ-003 — Ownership Propagation

Column and Task access is determined by ownership of their parent Board.

#### FR-AUTHZ-004 — Server-Side Authorization

All protected Board, Column, and Task operations shall verify ownership on the server.

---

## Non-Functional Requirements

### NFR-001 — Security

- Passwords shall be securely hashed.
- Passwords shall never be stored or logged in plain text.
- Production traffic shall use HTTPS.
- Protected endpoints require authentication.
- Authorization shall be checked server-side.
- Inputs shall be validated.
- Safe parameterized database access or equivalent ORM protection shall be used.

### NFR-002 — Session Security

Sessions shall:

- Be invalidated on logout.
- Not remain usable after invalidation.
- Avoid exposing credentials or secrets to client-side logs.

### NFR-003 — Performance

Under normal operating conditions:

- Board list requests should complete within 2 seconds.
- Opening a typical MVP Board should complete within 2 seconds after request receipt.
- Successful mutations should provide visible feedback within 1 second after server response.
- Drag and Drop must remain visually responsive.

### NFR-004 — Data Persistence

Successful create, update, delete, move, and reorder operations must persist in durable storage.

Refresh or re-login must not revert successful operations.

### NFR-005 — Data Consistency

- Every Column references an existing Board.
- Every Task references an existing Column.
- Tasks cannot exist without Columns.
- Parent deletion must not create orphaned data.

### NFR-006 — Responsive Web Interface

Core TeamFlow functionality shall remain usable on:

- Desktop
- Tablet
- Mobile

### NFR-007 — Browser Compatibility

Support the latest two stable major versions of:

- Chrome
- Firefox
- Edge
- Safari

### NFR-008 — Usability

- Destructive actions shall be distinguishable.
- Delete operations require confirmation.
- Validation errors shall identify invalid input.
- Successful operations shall produce visible state changes.

### NFR-009 — Accessibility

Core workflows should follow WCAG 2.1 AA principles where applicable.

At minimum:

- Controls have accessible names.
- Inputs have labels.
- Keyboard focus is visible.
- Text has sufficient contrast.
- Errors are not communicated only through color.

### NFR-010 — Maintainability

Domain concepts shall remain aligned with:

- User
- Board
- Column
- Task
- Priority
- Due Date

### NFR-011 — Error Handling

Errors must not expose:

- Passwords
- Authentication secrets
- Database credentials
- Internal stack traces
- Sensitive implementation information

### NFR-012 — Input Validation

Server-side validation is mandatory.

Client-side validation may improve UX but is not the source of truth.

---

## Constraints

### CON-001 — Product Scope

TeamFlow is currently a Task Management System, not a complete Project Management System.

### CON-002 — Fixed Domain Hierarchy

The domain hierarchy is:

`User → Board → Column → Task`

### CON-003 — Single Board Owner

A Board belongs only to its creator.

No shared ownership, invitations, members, guests, or permission matrices are supported.

### CON-004 — No Independent Task Status

Task workflow state is represented only by its Column.

### CON-005 — Permanent Deletion

There is no:

- Trash
- Restore
- Archive

### CON-006 — Cascading Deletion

Deleting a Board deletes its Columns and Tasks.

Deleting a Column deletes its Tasks.

### CON-007 — No Predefined Board Workflow

A Board starts empty.

`Todo → In Progress → Done` is an example only and is not automatically created.

### CON-008 — Limited Task Fields

Task fields are limited to:

- Title
- Description
- Due Date
- Priority

### CON-009 — Limited Priority Values

Priority is limited to:

- Low
- Medium
- High

### CON-010 — No Advanced Product Features

The scope excludes:

- Chat
- Messaging
- Voice/video calls
- CRM
- Accounting
- Enterprise resource management
- Advanced time tracking
- Advanced file management
- Advanced analytics
- Complex AI
- Billing
- Subscriptions
- Complex automation
- Programmable workflows

### CON-011 — No Unspecified Product Behavior

Undefined behavior must not automatically become a product Feature or Rule.

If an undefined decision affects:

- Product model
- Workflow
- Permissions
- Data lifecycle
- Scope

it must be clarified before becoming part of the product.

Engineering decisions that do not modify product behavior may be chosen during implementation.

### CON-012 — Source of Truth

`project.md` defines product context and scope.

`requirements.md` defines implementable requirements within that scope.

Changes affecting Scope, Rules, or Core Concepts must be reflected in the appropriate context documents.

---

## Acceptance Criteria

### AC-001 — Register User

**Given** the username and email are unused
**When** valid registration information is submitted
**Then** an account is created
**And** the user can authenticate using either username or email.

### AC-002 — Duplicate Registration

**Given** a username or email already exists
**When** registration uses that value
**Then** registration fails.

### AC-003 — Login with Email

**Given** a valid account
**When** correct email and password are submitted
**Then** authentication succeeds.

### AC-004 — Login with Username

**Given** a valid account
**When** correct username and password are submitted
**Then** authentication succeeds.

### AC-005 — Invalid Authentication

**When** invalid credentials are submitted
**Then** authentication fails
**And** no session is created
**And** the error does not reveal which credential failed.

### AC-006 — Logout

**Given** an authenticated session
**When** the user logs out
**Then** the session is invalidated.

### AC-007 — Create Empty Board

**When** an authenticated user creates a valid Board
**Then** the user becomes its sole owner
**And** no Columns are automatically created.

### AC-008 — Invalid Board Title

**When** an empty or whitespace-only Board title is submitted
**Then** the operation is rejected.

### AC-009 — Board Ownership Isolation

**Given** User A owns a Board
**When** User B attempts to access it
**Then** access is denied.

### AC-010 — Create Column

**When** the owner creates a valid Column
**Then** it is added at the end of the Board.

### AC-011 — Rename Column

**When** a valid new title is saved
**Then** it persists after refresh.

### AC-012 — Reorder Columns

**When** Columns are reordered using Drag and Drop
**Then** the new order persists after refresh.

### AC-013 — Delete Column

**Given** a Column contains Tasks
**When** deletion is confirmed
**Then** the Column and its Tasks are permanently deleted.

### AC-014 — Create Task

**When** a valid Task is created inside a Column
**Then** it is appended to that Column
**And** optional fields may remain unset.

### AC-015 — Invalid Task Title

**When** Title is empty, whitespace-only, or longer than 200 characters
**Then** the Task cannot be saved.

### AC-016 — Optional Task Fields

**When** valid Description, Due Date, or Priority values are saved
**Then** they persist after refresh.

### AC-017 — Priority Validation

**When** Priority is `Low`, `Medium`, `High`, or unset
**Then** it is valid.

Any other value must be rejected.

### AC-018 — No Default Priority

**When** a Task is created without Priority
**Then** Priority remains unset.

### AC-019 — Due Date

**When** a Due Date is saved
**Then** it represents only a calendar date and does not require time.

### AC-020 — Edit Task

**When** valid Task changes are saved
**Then** they persist after refresh.

### AC-021 — Reorder Tasks

**When** Tasks are reordered inside a Column
**Then** the new order persists.

### AC-022 — Move Task

**When** a Task is dragged to another Column
**Then** its Column association and position change
**And** the change persists.

### AC-023 — Task Status

**When** a Task moves to another Column
**Then** the destination Column represents its workflow state
**And** no independent status value is required.

### AC-024 — Delete Task

**When** Task deletion is confirmed
**Then** the Task is permanently removed.

### AC-025 — Delete Board

**Given** a Board contains Columns and Tasks
**When** Board deletion is confirmed
**Then** the Board, Columns, and Tasks are permanently deleted.

### AC-026 — Cross-User Modification

**Given** User A owns a resource
**When** User B attempts to modify it directly
**Then** the server rejects the operation.

### AC-027 — Persistence

**When** a create, update, move, or reorder operation succeeds
**Then** page refresh must preserve the result.

### AC-028 — Responsive Core Flows

**When** TeamFlow is used on desktop, tablet, or mobile
**Then** core workflows remain usable.

### AC-029 — Browser Support

**When** TeamFlow is used in a supported browser version
**Then** core functionality operates without browser-specific blocking defects.

### AC-030 — Undefined Features

**Given** a behavior is not defined in `project.md` or `requirements.md`
**And** implementing it would create a new Feature or product rule
**Then** it shall not be treated as an existing requirement
**And** the product decision must be clarified first.
