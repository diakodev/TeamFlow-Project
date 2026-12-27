# TeamFlow — Architecture

## System Architecture

TeamFlow uses a **Modular Monolith** architecture.

The frontend and backend are separate application layers and communicate through REST APIs.

The overall system structure is:

```text
Frontend
   ↓
REST API
   ↓
Backend Modular Monolith
   ↓
Prisma
   ↓
PostgreSQL
```

The backend remains a single deployable application while being internally divided into independent functional modules.

Each backend module must follow the same layered structure and must keep its responsibilities separated.

---

## Backend Architecture

The backend must use a **Layered Architecture inside a Modular Monolith**.

Each functional area of the backend should be implemented as a separate module.

The internal dependency flow of a backend module is:

```text
Controller
    ↓
Service
    ↓
Repository / Data Access
    ↓
Prisma
    ↓
PostgreSQL
```

### Controller Layer

The Controller layer is responsible for:

- Receiving REST API requests
- Reading request parameters and payloads
- Passing validated input to the Service layer
- Returning responses produced by the application flow

Controllers must not contain business logic.

### Service Layer

The Service layer is responsible for:

- Business logic
- Application rules
- Coordinating operations inside a module
- Calling the Repository / Data Access layer when persistence is required

Business logic must remain inside the Service layer and must not be placed inside Controllers.

### Repository / Data Access Layer

The Repository / Data Access layer is responsible for:

- Database access
- Data persistence
- Data retrieval
- Isolating Prisma operations from higher application layers

The Service layer must use this layer for database operations instead of directly accessing PostgreSQL.

### Prisma Layer

Prisma is the ORM used by the backend for communication with PostgreSQL.

Prisma is used through the Repository / Data Access layer.

### Database Layer

PostgreSQL is the persistence layer of the system.

---

## Frontend Architecture

The frontend must use a **Folder-Based Layered Architecture**.

The main frontend structure is:

```text
src/
  api/
  hooks/
  services/
  components/
  pages/
```

The expected dependency flow is:

```text
Components / Pages
        ↓
   Custom Hooks
        ↓
     Services
        ↓
       API
        ↓
    REST API
```

### API Layer

The `api` layer is responsible for communication with the backend REST API.

It sends requests and receives responses.

Business logic must not be implemented in this layer.

### Hooks Layer

The `hooks` layer contains custom React hooks.

TanStack Query queries and mutations must be implemented and managed inside custom hooks.

Components and Pages must consume these custom hooks and must not create TanStack Query queries or mutations directly.

### Services Layer

The `services` layer contains frontend business logic.

Services may coordinate application logic and use the API layer when backend communication is required.

Business logic must not be placed inside Components or Pages.

### Components Layer

The `components` layer contains reusable UI components.

Components may contain presentation and UI-specific behavior but must not contain business logic or direct API communication.

### Pages Layer

The `pages` layer contains page-level UI composition.

Pages may compose Components and use Custom Hooks.

Pages must not contain business logic or direct API communication.

---

## Frontend State Management

Frontend state is divided into Client State and Server State.

### Client State

Client State may use:

- React State
- Redux

React State should be used when state is local to a component or a limited part of the UI.

Redux may be used when Client State needs to be shared globally or across multiple unrelated parts of the frontend.

Redux is not required for every Client State value.

### Server State

Server State must be managed using **TanStack Query**.

TanStack Query must be used inside Custom Hooks.

Components and Pages must access Server State through those Custom Hooks.

Server State must not be moved into Redux when it belongs to TanStack Query.

---

## API Communication

Frontend and Backend communicate through **REST API**.

The communication flow is:

```text
Frontend API Layer
        ↓
      REST
        ↓
Backend Controllers
```

The detailed REST API rules, conventions, versioning, response format, error format, and endpoint design are intentionally not defined in this document and must be specified separately.

---

## Architecture Pattern

### System Pattern

**Modular Monolith**

The backend is a single application and deployment unit, but its internal structure is divided into functional modules.

### Backend Pattern

**Layered Architecture inside a Modular Monolith**

Each backend module follows this dependency direction:

```text
Controller
    ↓
Service
    ↓
Repository / Data Access
    ↓
Prisma
    ↓
PostgreSQL
```

Higher layers may depend on lower layers according to this flow.

Business logic belongs in the Service layer.

Database access belongs in the Repository / Data Access layer.

### Frontend Pattern

**Folder-Based Layered Architecture**

The frontend follows this dependency flow:

```text
Components / Pages
        ↓
   Custom Hooks
        ↓
     Services
        ↓
       API
```

TanStack Query is managed inside Custom Hooks.

Client State may use React State or Redux depending on its scope.

Server State must use TanStack Query.
