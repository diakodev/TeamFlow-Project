# TeamFlow — Project Context

## Project Overview

**TeamFlow** is a public web application for task management, inspired by tools like Trello.

The current goal is to build a simple experimental product for organizing and managing tasks using Kanban-style boards. Users can create, organize, move, and manage tasks visually.

At this stage, TeamFlow is an MVP and experimental product. Its main focus is providing a simple and practical task management experience rather than becoming a full project management platform.

---

## Core Problem

Task management in small teams and personal projects can easily become scattered, complicated, or dependent on tools that provide far more functionality than necessary.

TeamFlow aims to provide a simple and visual way to:

- See the current state of tasks at a glance
- Organize tasks across different workflow stages
- Move tasks easily between stages
- Keep the main information about each task in one place
- Reduce forgotten or lost tasks

---

## Target Users

TeamFlow is intended for:

- Individuals managing personal tasks
- Freelancers
- Small teams
- Startups and teams that need a lightweight task management tool

TeamFlow is designed for public use and is not limited to a specific company or organization.

---

## Goals

The main goals of the current version of TeamFlow are:

1. Provide a simple and visual way to manage tasks
2. Allow users to create Boards for organizing tasks
3. Allow users to define Columns representing different task stages
4. Allow users to create, edit, and delete Tasks
5. Allow Tasks to be moved between Columns
6. Provide a simple and understandable user experience
7. Build an extensible MVP for validating the TeamFlow idea

The initial version is considered successful when a user can create a Board and manage the complete lifecycle of multiple Tasks without requiring special training.

---

## Non-Goals

The following features are not part of the current TeamFlow scope:

- Advanced project management
- Internal chat or messaging
- Voice or video calls
- CRM functionality
- Accounting systems
- Enterprise resource management
- Advanced time tracking
- Advanced file management
- Advanced reporting and analytics
- Complex AI features
- Billing and subscription systems
- Complex organizational roles and permissions
- Complex automation systems
- Programmable workflow systems

These features must not be added unless there is an explicit decision to expand the project scope.

---

## Project Scope

### User

A user can:

- Sign up
- Log in
- Log out
- View and manage basic account information

### Board

A user can:

- Create a Board
- Edit a Board
- Delete a Board
- View their Boards

Each Board is an independent space for managing a collection of Tasks.

### Column

Each Board can contain multiple Columns.

A user can:

- Create a Column
- Rename a Column
- Delete a Column
- Reorder Columns

A Column represents a stage or state in the task workflow.

Example:

`Todo → In Progress → Done`

### Task

Each Column can contain multiple Tasks.

A user can:

- Create a Task
- View a Task
- Edit a Task
- Delete a Task
- Move a Task between Columns
- Reorder Tasks within a Column

Each Task in the initial version may contain:

- Title
- Description
- Due Date
- Priority

### Drag and Drop

Drag and Drop must support:

- Moving Tasks between Columns
- Reordering Tasks inside a Column
- Reordering Columns

---

## Core Concepts

### User

A person who has a TeamFlow account and uses the application.

### Board

The main workspace for managing Tasks.

Each Board contains multiple Columns.

### Column

A stage in the workflow of a Board.

A Column determines the current state of the Tasks inside it.

Examples:

- Todo
- In Progress
- Done

### Task

The primary unit of work in TeamFlow.

Each Task always belongs to a Column, and its current workflow state is determined by that Column.

### Priority

Represents the importance of a Task.

Initial Priority levels:

- Low
- Medium
- High

### Due Date

The target date for completing a Task.

---

## Project Rules

1. TeamFlow is currently a **Task Management System**, not a complete Project Management System.

2. Features outside the scope defined in this document must not be implemented without an explicit decision to expand the scope.

3. The primary domain structure is:

   `User → Board → Column → Task`

4. A Board can contain multiple Columns.

5. A Column belongs to exactly one Board.

6. A Task belongs to exactly one Column.

7. A Task does not have an independent `status` field in the current version. Its status is determined by the Column it belongs to.

8. Moving a Task to another Column represents a change in the Task's status.

9. Every Task must have a `Title`.

10. `Description`, `Due Date`, and `Priority` are optional Task properties.

11. Priority must be one of the following values:
    - Low
    - Medium
    - High

12. A user may only manage Boards they have access to.

13. Deleting a Board also deletes its dependent Columns and Tasks.

14. Deleting a Column also deletes the Tasks inside that Column.

15. Deletion is permanent in the current version. A Trash system is outside the current scope.

16. Archiving Boards, Columns, or Tasks is outside the current scope.

17. Advanced collaboration, multiple organizational Roles, and complex Permission systems are outside the current scope.

18. TeamFlow should remain as simple as possible and avoid unnecessary complexity.

19. Before adding a new feature, it must first be evaluated against the core goal of **simple task management**.

20. If a behavior is not defined in this document, it must not automatically become a product rule based on an assumption.

21. This document is the primary source of truth for the product context. Product behavior and implementation decisions must remain consistent with it.

22. When the project Scope, Rules, or Core Concepts change, this document must also be updated.
