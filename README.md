# TeamFlow

**A Full-Stack Kanban Task Management Application**

TeamFlow is a responsive task management application inspired by Kanban boards. It helps users organize tasks, manage workflows, and track progress through an intuitive interface.

## Live Demo

**[Visit TeamFlow](https://team-flow-project-blue.vercel.app)**

Explore the deployed application:

- Frontend: Vercel
- Backend: Railway
- Database: PostgreSQL (Neon)

## Features

- User registration and authentication.
- Personal workspace and board management.
- Task creation, editing, and deletion.
- Drag and drop tasks between lists.
- Task priorities and labels.
- Checklists and task progress tracking.
- Comments and file attachments.
- Responsive user interface.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript |
| State Management | TanStack Query, Redux |
| Routing | React Router |
| Styling | Tailwind CSS |
| Forms & Validation | React Hook Form, Yup |
| Backend | NestJS, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Testing | Jest |
| Package Manager | PNPM |

## Architecture

TeamFlow follows a **Modular Monolith** architecture on the backend and a folder-based architecture on the frontend.

The application uses REST APIs for communication between the frontend and backend.

Frontend architecture:

- **API:** Handles HTTP requests.
- **Hooks:** Manages server state using TanStack Query.
- **Services:** Contains application and business logic.
- **Components:** Provides reusable UI elements.
- **Pages:** Composes application screens.

TanStack Query manages server state, while Redux and React state handle client-side state when needed.

## Project Structure

```text
TeamFlow-Project/
├── BackEnd/
├── FrontEnd/
├── Context/
├── .gitignore
└── README.md
```

### Context Engineering

TeamFlow follows a documentation-driven development approach. Project context files define requirements, technical decisions, architecture, domain rules, and development guidelines.

Documentation is maintained under the `Context/` directory.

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

## Deployment

The application is deployed using:

- **Frontend:** [Vercel](https://vercel.com/)
- **Backend:** [Railway](https://railway.com/)
- **Database:** [Neon](https://neon.tech/)

The frontend communicates with the deployed backend through environment-based API configuration.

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

TeamFlow is a portfolio project developed to demonstrate full-stack software engineering skills, including frontend development, backend development, database integration, application architecture, and deployment.

## License

[License to be defined]
