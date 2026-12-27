# TeamFlow — UI Guidelines

## Design Principles

TeamFlow UI must follow these principles:

### Simple

- The interface must remain simple and focused on task management.
- Unnecessary visual or interaction complexity must be avoided.
- UI elements must exist only when they support a defined product behavior.

### Clear

- Actions, labels, form fields, navigation, and system states must be understandable without product-specific training.
- Destructive actions must be visually distinguishable from normal actions.
- Validation and error messages must clearly explain what requires user attention.

### Consistent

- Shared UI patterns must behave consistently across the application.
- Similar interactions must use the same shared component patterns.
- Spacing, alignment, control behavior, loading states, error states, and form behavior must remain consistent.

### Minimal

- The interface must avoid unnecessary decoration.
- Content and actions must have a clear visual hierarchy.
- Feature-specific UI must not introduce global UI complexity unless explicitly approved.

### Accessible

Core UI flows must follow WCAG 2.1 AA principles where applicable.

At minimum:

- Interactive controls must have accessible names.
- Form fields must have associated labels.
- Keyboard focus must remain visible.
- Validation and error states must not rely only on color.
- Text and interactive controls must maintain sufficient contrast.

### Responsive

- The application must be usable on mobile, tablet, and desktop.
- Responsive behavior must follow a mobile-first approach.
- Core functionality must remain available across supported viewport sizes.

### Predictable

- Similar user actions must produce consistent UI behavior.
- Loading, validation, errors, destructive actions, and navigation must use predictable patterns throughout the application.

---

## Layout

TeamFlow must use a shared application shell.

The general layout is:

```text
┌─────────────────────────────────────────┐
│                 Header                  │
├──────────────┬──────────────────────────┤
│              │                          │
│   Sidebar    │       Main Content       │
│   / Navbar   │                          │
│              │                          │
└──────────────┴──────────────────────────┘
```

The exact content inside the shell may vary by Feature, but the shell behavior must remain consistent.

### Header

The Header is the global top-level application area.

Responsibilities:

- Provide the global shell header.
- Provide access to the navigation control on smaller screens.
- Contain only global application-level UI.
- Remain independent from Feature-specific business logic.

Rules:

- The Header must not contain Feature business logic.
- Feature-specific content must not redefine the global Header behavior.
- The Header must adapt to available viewport width.

### Sidebar

The Sidebar is the primary container for application navigation on larger screens.

Rules:

- On larger viewports, the Sidebar may remain visible as part of the application shell.
- On smaller viewports, the Sidebar must not permanently consume limited screen width.
- On mobile and smaller layouts, Sidebar content must be accessible through a collapsible or off-canvas navigation pattern.
- Sidebar behavior must not contain Feature business logic.

### Navbar

The Navbar represents the shared primary navigation content.

Rules:

- Primary application navigation must use a consistent Navbar structure.
- On larger screens, Navbar content may be presented inside the Sidebar.
- On smaller screens, the same navigation must remain accessible through the mobile navigation state opened from the Header.
- Navigation must remain accessible by keyboard.
- Feature-specific navigation rules are outside this document.

### Main Content

The Main Content area contains page and Feature UI.

Rules:

- Main Content must use the remaining available application-shell space.
- Content must not be hidden underneath the Header or Sidebar.
- Pages must preserve readable spacing and hierarchy.
- Feature-specific layouts must be defined inside the relevant Feature context rather than this document.

---

## Responsive Design

TeamFlow must use a **mobile-first** responsive strategy.

### Responsive Rules

- Base styles must target mobile layouts first.
- Larger layouts must be progressively enhanced using Tailwind responsive breakpoint utilities.
- Tailwind's standard breakpoint system must be used.
- Custom breakpoint values must not be introduced unless explicitly approved.
- Core workflows must remain usable on mobile, tablet, and desktop.
- Responsive changes may alter layout and positioning, but must not remove required functionality.

### Application Shell Behavior

#### Mobile

- Main Content is the primary visible area.
- Sidebar navigation is not permanently displayed.
- Navigation must be accessible from the Header through a collapsible or off-canvas pattern.
- Layouts must avoid unnecessary horizontal overflow.

#### Tablet

- Layout may progressively expose more navigation and content space using Tailwind breakpoints.
- The application must preserve access to all core navigation and UI actions.

#### Desktop

- Header, Sidebar, Navbar, and Main Content may be displayed together as the full application shell.
- The Sidebar may remain persistently visible when sufficient screen width is available.

Feature-specific responsive behavior must be defined separately inside the relevant Feature.

---

## Loading State

Loading states for page and server content must use **Skeleton UI**.

### Skeleton Rules

- Skeletons must represent the approximate structure of the content being loaded.
- Skeleton layout must minimize unnecessary layout shifts when real content is rendered.
- Skeletons must be used for initial server-state loading where content is not yet available.
- Loading UI must not expose stale technical messages or implementation details.
- Feature-specific Skeleton composition must be defined within the relevant Feature.

### Mutation and Form Submission

For an in-progress form submission or mutation:

- The active submit/action control must indicate that the action is pending.
- Duplicate submissions must be prevented while the current submission is pending.
- Existing form input must remain visible.
- The entire form must not be replaced with a page-level Skeleton only because a submission is pending.

Server-state loading behavior must remain managed through TanStack Query custom hooks.

---

## Error State

Error UI must communicate failures clearly without exposing sensitive technical details.

### General Error Rules

- User-facing errors must use understandable language.
- Internal stack traces, credentials, secrets, database details, or sensitive implementation information must never be displayed.
- Error states must not rely only on color.
- Error content must appear close to the UI context where the failure occurred.

### Data Loading Errors

When server content cannot be loaded:

- The error state must be displayed inside the affected content area.
- Unrelated areas of the page should remain usable when possible.
- The Feature is responsible for its specific error message and recovery behavior.

### Action and Mutation Errors

When an action or mutation fails:

- The error must be shown close to the related action or form.
- Existing user-entered data must not be cleared solely because the server operation failed.
- The UI must not display a successful state unless the operation actually succeeds.

### Form Validation Errors

- Field-specific validation errors must be displayed near the corresponding field.
- Errors must identify what needs to be corrected.
- Validation errors must not be communicated only through color.

---

## Forms

TeamFlow forms must use:

- React Hook Form
- Yup

### Form Responsibilities

React Hook Form must manage:

- Form state
- Field registration
- Submission state
- Client-side form interaction

Yup must define:

- Client-side validation schemas
- Field validation rules
- Form validation rules

### Validation Behavior

- Every user input that has defined validation rules must be validated on the frontend.
- Frontend validation must match the product requirements defined for that input.
- Frontend validation is for user experience and must not replace backend validation.
- The backend remains the authoritative validation boundary.
- Validation schemas must not introduce product rules that are not already defined in the project context.

### Validation Timing

Forms must use the following interaction model:

1. The initial form must not show validation errors before meaningful user interaction.
2. The form is validated when the user attempts submission.
3. After a field has an active validation error, changes to that field may revalidate it so the user can see when the error is resolved.

### Form Submission

During form submission:

- Duplicate submission must be prevented.
- The submit control must expose a pending state.
- User-entered values must remain available while the request is pending.
- Server errors must not unnecessarily reset the form.
- Successful form behavior must follow the requirements of the relevant Feature.

### Form Accessibility

- Every form control must have an associated accessible label.
- Validation errors must be associated with the relevant field.
- Keyboard navigation must remain usable.
- Disabled and pending states must remain understandable to users.

Feature-specific fields, schemas, validation rules, and submission behavior must be defined inside the relevant Feature.

---

## Components

UI components are divided into shared UI components and Feature-specific components.

### Shared UI Components

Shared components provide reusable presentation and interaction patterns across the application.

Examples of shared component responsibilities include:

- Application Shell
- Header
- Sidebar
- Navbar
- Buttons
- Form controls
- Form field wrappers
- Validation messages
- Skeleton UI
- General error-state presentation
- Confirmation dialogs

These are shared UI concepts only. Their Feature-specific content and behavior must be defined elsewhere.

### Shared Component Rules

Shared UI components must:

- Focus on presentation and generic UI interaction.
- Be reusable where the same UI pattern is required.
- Avoid Business Logic.
- Avoid direct API communication.
- Avoid direct TanStack Query Query or Mutation creation.
- Receive data and behavior through typed props or appropriate UI state.
- Preserve accessibility requirements.
- Avoid duplicating existing reusable UI behavior.

### Feature-Specific Components

Feature-specific components must be managed within the context of their respective Feature.

This document must not define:

- Feature-specific page composition
- Feature-specific form fields
- Feature-specific actions
- Feature-specific business rules
- Feature-specific navigation behavior
- Feature-specific loading layouts
- Feature-specific error recovery logic

Feature components must still respect the global UI principles, responsive rules, form rules, state-management boundaries, and accessibility requirements defined in this document.

---

## State Management Boundaries

### Server State

- Server State must use TanStack Query.
- Queries and Mutations must be implemented inside Custom Hooks.
- Components and Pages must consume those Custom Hooks.
- Components and Pages must not create TanStack Query Queries or Mutations directly.

### Client State

- React State may be used for local UI state.
- Redux may be used when Client State needs to be shared globally or across unrelated UI areas.
- Redux must not be used as a replacement for TanStack Query Server State.
- UI state-management choices must remain proportional to the scope of the state.

---

## Visual Design Boundary

This document does not define a dedicated visual design system.

The following remain outside the scope of this document unless separately approved:

- Product color palette
- Typography system
- Custom spacing scale
- Custom border-radius system
- Custom shadow system
- Dark mode
- Feature-specific visual styling

Tailwind utilities may be used to implement the layout and responsive behavior defined in this document, but this file does not establish additional visual design tokens.
