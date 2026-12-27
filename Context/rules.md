# TeamFlow — Project Rules

## TypeScript and Type Safety

- The entire project must be implemented in TypeScript.
- The project must use the strictest practical TypeScript type-safety configuration.
- The use of `any` is strictly forbidden.
- If a value cannot be typed safely in advance, `unknown` must be used instead of `any`.
- Values typed as `unknown` must be narrowed or validated before use.
- Implicit `any` must not be allowed.
- Type assertions must not be used to bypass type safety.
- Types must accurately represent the real shape and behavior of application data.
- Type safety rules apply to both the frontend and backend.

## Frontend State Management

### Server State

- TanStack Query must be used for server state and API-related state management.
- Query and Mutation logic must be managed inside custom hooks.
- Components and Pages must not create or manage TanStack Query queries or mutations directly.
- Components and Pages must consume the custom hooks that expose the required server-state operations.

### Client State

- Redux may be used for shared or global client state.
- Redux is not required for every client-side state value.
- Local React state or other appropriate React state mechanisms may be used when the state is local to a component or a small part of the UI.
- Server state must not be moved into Redux when it belongs to TanStack Query.

## Frontend Folder Architecture

The frontend must use a folder-based layered structure.

The main frontend responsibilities must be separated into these folders:

```text
src/
  api/
  hooks/
  services/
  components/
  pages/
```

Each folder has a distinct responsibility and these boundaries must be respected.

## API Layer Rules

- The `api` layer is responsible for sending API requests and receiving API responses.
- API communication code must be isolated inside the `api` layer.
- The `api` layer must not contain business logic.
- Components and Pages must not send API requests directly.

## Hooks Layer Rules

- Custom hooks must be placed inside the `hooks` layer.
- TanStack Query queries and mutations must be implemented inside custom hooks.
- Components and Pages must use these custom hooks instead of interacting with TanStack Query directly.
- Custom hooks may coordinate server-state behavior and expose the required state and actions to Components and Pages.

## Services Layer Rules

- Business logic must be implemented inside the `services` layer.
- Services may use the `api` layer when business logic requires data from or sends data to the backend.
- Custom hooks may use services as part of query and mutation execution.
- Business rules, transformations, and reusable application logic must not be placed inside Components or Pages.

The expected dependency flow is:

```text
Components / Pages
        ↓
   Custom Hooks
        ↓
     Services
        ↓
       API
```

TanStack Query is managed inside the Custom Hooks layer.

## Components and Pages Rules

- Components and Pages must focus on presentation, user interaction, and composition.
- Business logic must not be implemented inside Components or Pages.
- Components and Pages must not call the API layer directly.
- Components and Pages must not create TanStack Query queries or mutations directly.
- UI-specific logic is allowed inside Components and Pages when it does not represent business logic.

Examples of allowed UI-specific logic include:

- Opening or closing a modal
- Handling local UI state
- Simple event handlers
- Conditional rendering
- Display-only formatting

## Code Reuse

- Duplicate business logic must not be created.
- Duplicate reusable implementation logic must not be copied across the codebase.
- Shared behavior must be extracted into an appropriate reusable function, service, hook, utility, or component.
- Existing reusable logic must be reused instead of reimplemented.
- Reuse must preserve the defined architectural layer boundaries.

## Validation

- User inputs must be validated on both the frontend and backend.
- API input payloads must be validated by the backend.
- Frontend validation must not replace backend validation.
- Backend code must not trust data only because it has already been validated by the frontend.
- Invalid input must not be processed as valid application data.
- Validation must preserve TypeScript type safety and must not rely on `any`.

## Architectural Boundaries

- Business logic belongs in the `services` layer.
- API communication belongs in the `api` layer.
- TanStack Query logic belongs in custom hooks inside the `hooks` layer.
- Presentation and UI interaction belong in `components` and `pages`.
- Components and Pages must interact with server state through custom hooks.
- The defined layer responsibilities must not be bypassed during implementation.
