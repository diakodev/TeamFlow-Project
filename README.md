# TeamFlow

**TeamFlow** is a lightweight, web-based task management application inspired by Trello. It provides a Kanban-style interface for organizing tasks through Boards and Columns, helping users manage their work with a simple and structured workflow.

The project is built as a portfolio-oriented application, with a focus on clean architecture, maintainable code, clear separation of responsibilities, and a well-defined development process.

## Live Demo

- **Live Application:** [Coming Soon]
- **Repository:** [GitHub Repository URL]

## Overview

TeamFlow is designed to make task organization straightforward. Users can create Boards, organize their work into Columns, and manage Tasks through a visual Kanban workflow.

The application focuses on essential task management capabilities rather than complex project management features.

## Core Features

### Board Management
- Create, view, update, and delete Boards.
- Manage Boards owned by the authenticated user.

### Column Management
- Create, rename, and delete Columns.
- Reorder Columns within a Board.
- Organize Tasks into different workflow stages.

### Task Management
- Create, view, update, and delete Tasks.
- Assign a title and optional description.
- Set an optional due date.
- Set a priority level: Low, Medium, or High.
- Move Tasks between Columns.
- Reorder Tasks within a Column.

### Drag and Drop
- Move Tasks between Columns.
- Reorder Tasks within the same Column.
- Reorder Columns within a Board.

## Technology Stack

### Frontend
- React
- TypeScript
- TanStack Query
- React Router
- Redux
- Tailwind CSS (CDN)

### Backend
- NestJS
- TypeScript

### Database & ORM
- PostgreSQL
- Prisma

### Testing
- Jest

### Package Manager
- PNPM

### Security
- OWASP Top 10 security considerations

## Architecture

TeamFlow follows a **Modular Monolith** architecture on the backend, with separate frontend and backend applications communicating through REST APIs.

### Backend Architecture

The backend follows a layered architecture:

`Controller → Service → Repository → Prisma → PostgreSQL`

Each layer has a specific responsibility:

- **Controller:** Handles incoming HTTP requests and responses.
- **Service:** Contains application business logic.
- **Repository:** Handles data access and persistence.
- **Prisma:** Provides database access through the ORM.
- **PostgreSQL:** Stores application data.

### Frontend Architecture

The frontend uses a folder-based architecture with the following responsibility-oriented layers:

- **API:** Handles communication with the backend.
- **Hooks:** Manages server-state queries and mutations using TanStack Query.
- **Services:** Contains frontend application logic.
- **Components:** Provides reusable UI elements.
- **Pages:** Composes the application screens.

TanStack Query is used for server state, while Redux and React state are used for client-side state when needed.

## Project Context & Documentation

TeamFlow follows a documentation-driven development approach. Its context files define the project's requirements, technical decisions, architecture, domain rules, and development guidelines.

The documentation is maintained under the `Context/` directory.

| File | Description |
|---|---|
| `project.md` | Project overview, goals, and scope |
| `requirements.md` | Functional and non-functional requirements |
| `stack.md` | Approved technology stack |
| `rules.md` | Development rules and coding guidelines |
| `architecture.md` | System and application architecture |
| `domain.md` | Domain concepts and business rules |
| `ui.md` | UI design and implementation guidelines |

Feature-specific documentation is maintained under:

`Context/Feature/`

Current feature documentation:

- `task.md` — Task feature specifications and capabilities.

## Project Scope

TeamFlow focuses on essential Kanban-based task management.

The following areas are intentionally outside the current project scope:

- Advanced project management capabilities.
- Internal chat and communication systems.
- Voice and video calls.
- CRM, accounting, and ERP functionality.
- Advanced automation and workflow engines.
- Billing and subscription management.
- Complex roles and permission systems.

## Development Principles

The project emphasizes:

- Separation of concerns.
- Type-safe development with TypeScript.
- Maintainable and modular code.
- Clear frontend and backend responsibilities.
- Server-side validation and ownership checks.
- Consistency between implementation and documented requirements.
- Avoiding unnecessary dependencies and unapproved architectural changes.

## Getting Started

Setup and installation instructions will be documented after finalizing the repository configuration and environment variables.

Environment-specific configuration should be provided through environment variables. Do not commit actual secrets, credentials, or private configuration files to the repository.

## Project Status

TeamFlow is an evolving portfolio project. Its implementation and documentation are maintained together to keep technical decisions and application behavior aligned.

## License

[License to be defined]