# TeamFlow — Domain Model

## Entities

### User

A `User` represents a person who owns and uses a TeamFlow account.

Core properties:

- Username
- Email
- Credentials

Business-relevant characteristics:

- Username must be unique.
- Email must be unique.
- A User may own zero or more Boards.
- A User is the sole owner of every Board they create.
- User and Account are treated as the same domain concept in the current version.

---

### Board

A `Board` is the main task-management workspace owned by a User.

Core properties:

- Title

Business-relevant characteristics:

- A Board must have a non-empty title.
- A Board belongs to exactly one User.
- The User who creates a Board becomes its owner.
- Board ownership cannot be transferred in the current version.
- A Board may contain zero or more Columns.
- A newly created Board may exist without any Columns.

---

### Column

A `Column` represents a stage in the workflow of a Board.

Core properties:

- Title
- Position within the Board

Business-relevant characteristics:

- A Column must have a non-empty title.
- A Column belongs to exactly one Board.
- A Column cannot exist independently from a Board.
- A Board may contain zero or more Columns.
- Columns inside a Board have an explicit order.
- The position of a Column represents its order within the Board.

---

### Task

A `Task` is the primary unit of work in TeamFlow.

Core properties:

- Title
- Description
- Due Date
- Priority
- Position within the Column

Business-relevant characteristics:

- A Task must belong to exactly one Column.
- A Task cannot exist without a Column.
- A Column may contain zero or more Tasks.
- Task Title is required.
- Task Title must contain at least one non-whitespace character.
- Task Title must not exceed 200 characters.
- Task Description is optional.
- Task Description must not exceed 5,000 characters.
- Due Date is optional.
- Priority is optional.
- Tasks inside a Column have an explicit order.
- The position of a Task represents its order within its current Column.

#### Priority

`Priority` is a property of a Task and is not an independent Entity.

Allowed values:

- `Low`
- `Medium`
- `High`

Rules:

- Priority may be unset.
- No default Priority is automatically assigned.
- Values outside the defined set are not valid.

#### Due Date

`Due Date` is a property of a Task and is not an independent Entity.

Rules:

- Due Date is optional.
- Due Date represents a calendar date only.
- Due Date does not represent a time of day.
- Due Date does not represent a timezone.

#### Position

`Position` is not an independent Entity.

It represents ordering within a parent collection:

- Column Position represents the order of a Column inside a Board.
- Task Position represents the order of a Task inside a Column.

---

## Entity Relationships

The primary domain relationship is:

```text
User
  └── Board
        └── Column
              └── Task
```

### User and Board

Relationship:

```text
User 1 ───── 0..* Board
```

Rules:

- A User may own zero or more Boards.
- A Board must have exactly one User as its owner.
- The owner is the User who created the Board.
- Board ownership is not transferable.
- Shared Board ownership is not supported.

---

### Board and Column

Relationship:

```text
Board 1 ───── 0..* Column
```

Rules:

- A Board may contain zero or more Columns.
- A Column belongs to exactly one Board.
- A Column cannot belong to multiple Boards.
- A Column cannot exist without a Board.

---

### Column and Task

Relationship:

```text
Column 1 ───── 0..* Task
```

Rules:

- A Column may contain zero or more Tasks.
- A Task belongs to exactly one Column at a time.
- A Task cannot belong to multiple Columns at the same time.
- A Task cannot exist without a Column.

---

### Board and Task

A Task is related to a Board through its Column.

```text
Board
  └── Column
        └── Task
```

A Task does not directly belong to a Board independently of its Column.

---

## Business Rules

### Ownership Rules

1. Every Board has exactly one owner.
2. The Board owner is the User who created the Board.
3. Board ownership cannot be transferred in the current version.
4. A User may only manage Boards they own.
5. Access to Columns and Tasks is derived from ownership of their parent Board.
6. Shared ownership, Board members, guests, roles, and collaborative permissions are not part of the current domain.

---

### Board Rules

1. A Board must have a non-empty title.
2. A Board may exist without Columns.
3. A newly created Board does not automatically receive predefined Columns.
4. Deleting a Board permanently removes:
   - The Board
   - All Columns belonging to the Board
   - All Tasks belonging to those Columns
5. Board restoration, Trash, and Archive are not part of the current domain.

---

### Column Rules

1. A Column must belong to exactly one Board.
2. A Column must have a non-empty title.
3. Columns within a Board have an explicit order.
4. Reordering Columns changes their position within the same Board.
5. Reordering Columns does not change which Tasks belong to each Column.
6. Deleting a Column permanently removes:
   - The Column
   - All Tasks belonging to that Column
7. Column restoration, Trash, and Archive are not part of the current domain.

---

### Task Rules

1. A Task must belong to exactly one Column.
2. A Task cannot exist without a Column.
3. A Task must have a valid Title.
4. Task Title must not exceed 200 characters.
5. Task Description is optional and must not exceed 5,000 characters.
6. Due Date is optional.
7. Priority is optional.
8. Priority may only be:
   - `Low`
   - `Medium`
   - `High`
9. A Task does not have an independent workflow status.
10. The current Column of a Task represents its workflow state.
11. Moving a Task to another Column changes its workflow state.
12. A Task may only be moved between Columns that belong to the same Board.
13. Tasks inside a Column have an explicit order.
14. Reordering a Task changes its position within its current Column.
15. Moving a Task to another Column changes:

- Its Column relationship
- Its position within the destination Column

16. Deleting a Task permanently removes it.
17. Task restoration, Trash, and Archive are not part of the current domain.

---

### Ordering Rules

1. Columns are ordered within their parent Board.
2. Tasks are ordered within their parent Column.
3. Column Position has meaning only within its Board.
4. Task Position has meaning only within its current Column.
5. Moving or reordering an Entity must result in a clear and unambiguous order within its parent collection.

---

### Domain Boundary Rules

1. The current domain is focused on task management.
2. The domain hierarchy is:

```text
User → Board → Column → Task
```

3. `Priority`, `Due Date`, and `Position` are domain properties and are not independent Entities.
4. Task workflow status is derived from Column membership.
5. New domain Entities, relationships, or business rules must not be introduced unless they are explicitly approved and added to the project context.
