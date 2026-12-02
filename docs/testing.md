# Frontend Testing

This document explains the testing strategy used in the Task Master frontend, including Vitest, React Testing Library, User Event, JSDOM, test setup, component testing, validation testing, Redux testing, service mocking, and coverage reporting.

## Overview

Task Master Frontend uses automated tests to verify application behavior and prevent regressions.

The testing stack includes:

- Vitest
- React Testing Library
- Testing Library User Event
- Testing Library Jest DOM
- JSDOM

The tests focus on user-visible behavior rather than component implementation details.

```text
Test File
   │
   ▼
Render Component
   │
   ▼
Simulate User Interaction
   │
   ▼
Observe UI Behavior
   │
   ▼
Assert Expected Result
```

---

## Technology Stack

### Vitest

Vitest is used as the main test runner.

It provides:

- Test suites
- Assertions
- Mock functions
- Module mocking
- Coverage reports
- Watch mode
- UI mode

### React Testing Library

React Testing Library is used to render React components and interact with the DOM.

It encourages tests that resemble how users interact with the application.

### User Event

`@testing-library/user-event` is used to simulate realistic user interaction.

Examples:

- Typing into input fields
- Clicking buttons
- Selecting options
- Uploading files
- Tabbing between fields

### JSDOM

JSDOM provides a browser-like DOM environment inside Node.js.

It allows React components to be tested without opening a real browser.

---

## Installation

The required testing dependencies are included in the project.

```bash
npm install
```

Main testing dependencies:

```text
vitest
jsdom
@testing-library/react
@testing-library/user-event
@testing-library/jest-dom
```

---

## Test Commands

Run tests in watch mode:

```bash
npm test
```

Run Vitest UI:

```bash
npm run test:ui
```

Generate a coverage report:

```bash
npm run test:coverage
```

Run all tests once:

```bash
npm test -- --run
```

Run a specific test file:

```bash
npm test -- Login.test.tsx
```

Run tests matching a specific name:

```bash
npm test -- -t "should submit login form"
```

---

## Project Structure

Recommended test structure:

```text
tests/
├── setup.ts
├── validations/
│   ├── login.validation.test.ts
│   ├── register.validation.test.ts
│   └── task.validation.test.ts
├── redux/
│   ├── taskSlice.test.ts
│   ├── profileSlice.test.ts
│   └── snackbarSlice.test.ts
├── pages/
│   ├── Login.test.tsx
│   ├── Register.test.tsx
│   └── MyTask.test.tsx
├── components/
│   ├── ProtectedRoute.test.tsx
│   └── TaskCard.test.tsx
└── services/
    └── auth.service.test.ts
```

Tests may also be placed next to the tested file.

Example:

```text
src/
└── pages/
    └── login/
        ├── Login.tsx
        └── Login.test.tsx
```

Either structure is acceptable as long as it is used consistently.

---

## Vitest Configuration

Vitest can be configured inside `vite.config.ts`.

Example:

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

export default defineConfig({
  plugins: [react(), svgr()],

  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    css: true,
  },
});
```

Configuration explanation:

```text
globals
└── Enables describe, it, expect, and vi globally

environment
└── Uses JSDOM for browser-like testing

setupFiles
└── Loads shared test configuration

css
└── Allows components with CSS imports to be tested
```

---

## TypeScript Configuration

The application TypeScript configuration must include Vitest and Jest DOM types.

Example:

```json
{
  "compilerOptions": {
    "types": ["vite/client", "vitest/globals", "@testing-library/jest-dom"]
  }
}
```

This allows TypeScript to recognize:

```ts
describe;
it;
expect;
beforeEach;
afterEach;
vi;
```

It also enables DOM matchers such as:

```ts
toBeInTheDocument();
toBeVisible();
toHaveValue();
toBeDisabled();
```

The frontend uses Vitest, not Jest.

The Jest DOM package only provides additional DOM matchers and does not change the test runner.

---

## Test Setup

Create a shared setup file:

```text
tests/setup.ts
```

Example:

```ts
import "@testing-library/jest-dom";
import { vi } from "vitest";

Object.defineProperty(window, "matchMedia", {
  writable: true,

  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,

    addListener: vi.fn(),
    removeListener: vi.fn(),

    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
```

The `matchMedia` mock is useful for UI libraries that use responsive browser APIs.

---

## Browser API Mocks

JSDOM does not implement every browser API.

Some components may require additional mocks.

### ResizeObserver

```ts
class ResizeObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

global.ResizeObserver = ResizeObserverMock;
```

### ScrollTo

```ts
Object.defineProperty(window, "scrollTo", {
  writable: true,
  value: vi.fn(),
});
```

### URL.createObjectURL

```ts
Object.defineProperty(URL, "createObjectURL", {
  writable: true,
  value: vi.fn(() => "mock-object-url"),
});
```

Only add browser mocks when a tested component requires them.

---

## Testing Principles

Tests should focus on application behavior.

Recommended:

```text
The user sees the login form
The user types an email
The user submits the form
The user sees a validation message
```

Avoid testing internal implementation details such as:

```text
Internal component state
Private helper variables
Exact hook call order
Internal library implementation
```

---

## Query Priority

React Testing Library recommends selecting elements in a way that resembles how users find them.

Recommended priority:

1. `getByRole`
2. `getByLabelText`
3. `getByPlaceholderText`
4. `getByText`
5. `getByDisplayValue`
6. `getByTestId`

Prefer:

```ts
screen.getByRole("button", {
  name: /login/i,
});
```

Instead of:

```ts
screen.getByTestId("login-button");
```

Use `data-testid` only when there is no better accessible query.

---

## Query Types

### `getBy`

Use when the element must already exist.

```ts
const button = screen.getByRole("button", {
  name: /login/i,
});
```

It throws an error if the element is missing.

### `queryBy`

Use when checking that an element does not exist.

```ts
expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
```

### `findBy`

Use for elements that appear asynchronously.

```ts
const message = await screen.findByText(/login successfully/i);
```

---

## Arrange, Act, Assert

Tests should follow the Arrange, Act, Assert structure.

```ts
it("should submit the login form", async () => {
  // Arrange
  const user = userEvent.setup();

  render(<Login />);

  // Act
  await user.type(
    screen.getByLabelText(/email/i),
    "john@example.com",
  );

  await user.type(
    screen.getByLabelText(/password/i),
    "@Jhone123",
  );

  await user.click(
    screen.getByRole("button", {
      name: /login/i,
    }),
  );

  // Assert
  expect(
    await screen.findByText(/welcome/i),
  ).toBeInTheDocument();
});
```

---

## Testing Form Validation

Formik and Yup validation should be tested from the user perspective.

Example:

```ts
import {
  render,
  screen,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import Login from "../../src/pages/login/Login";

describe("Login validation", () => {
  it("should display required validation messages", async () => {
    const user = userEvent.setup();

    render(<Login />);

    await user.click(
      screen.getByRole("button", {
        name: /login/i,
      }),
    );

    expect(
      await screen.findByText(
        /email is required/i,
      ),
    ).toBeInTheDocument();

    expect(
      await screen.findByText(
        /password is required/i,
      ),
    ).toBeInTheDocument();
  });
});
```

---

## Testing Yup Schemas Directly

Validation schemas may also be tested separately.

Example:

```ts
import { describe, expect, it } from "vitest";

import validations from "../../src/validations";

describe("login validation", () => {
  it("should accept valid login data", async () => {
    const payload = {
      email: "john@example.com",
      password: "@Jhone123",
    };

    await expect(validations.login.validate(payload)).resolves.toEqual(payload);
  });

  it("should reject an invalid email", async () => {
    const payload = {
      email: "john@example",
      password: "@Jhone123",
    };

    await expect(validations.login.validate(payload)).rejects.toThrow(
      "Email format not valid",
    );
  });
});
```

Direct schema tests are useful for validating edge cases without rendering a component.

---

## Testing Components

A component test should verify:

- Required elements are rendered
- User interaction works
- Conditional content is displayed
- Callback functions are called
- Loading and disabled states work

Example:

```ts
interface TaskCardProps {
  title: string;
  onDelete: () => void;
}

it("should call delete handler", async () => {
  const user = userEvent.setup();
  const handleDelete = vi.fn();

  render(
    <TaskCard
      title="Test Task"
      onDelete={handleDelete}
    />,
  );

  await user.click(
    screen.getByRole("button", {
      name: /delete/i,
    }),
  );

  expect(handleDelete).toHaveBeenCalledTimes(1);
});
```

---

## Testing Password Visibility

Example:

```ts
it("should toggle password visibility", async () => {
  const user = userEvent.setup();

  render(<Login />);

  const passwordInput =
    screen.getByLabelText(/password/i);

  expect(passwordInput).toHaveAttribute(
    "type",
    "password",
  );

  await user.click(
    screen.getByRole("button", {
      name: /show password/i,
    }),
  );

  expect(passwordInput).toHaveAttribute(
    "type",
    "text",
  );
});
```

The exact accessible name depends on the rendered UI library component.

---

## Testing Loading States

Example:

```ts
it("should disable submit button while submitting", async () => {
  const user = userEvent.setup();

  render(<Login />);

  await user.type(
    screen.getByLabelText(/email/i),
    "john@example.com",
  );

  await user.type(
    screen.getByLabelText(/password/i),
    "@Jhone123",
  );

  await user.click(
    screen.getByRole("button", {
      name: /login/i,
    }),
  );

  expect(
    screen.getByRole("button", {
      name: /login/i,
    }),
  ).toBeDisabled();
});
```

---

## Testing Async Behavior

Use `findBy` or `waitFor` for asynchronous updates.

Example:

```ts
import { waitFor } from "@testing-library/react";

await waitFor(() => {
  expect(mockLoginUser).toHaveBeenCalled();
});
```

Do not use arbitrary delays:

```ts
await new Promise((resolve) => setTimeout(resolve, 1000));
```

Tests should wait for observable behavior rather than fixed durations.

---

## Mocking Modules

Vitest provides `vi.mock()` for module mocking.

Example:

```ts
vi.mock("../../src/services/auth.service", () => ({
  loginUser: vi.fn(),
}));
```

Import the mocked function:

```ts
import { loginUser } from "../../src/services/auth.service";

const mockLoginUser = vi.mocked(loginUser);
```

Set a successful response:

```ts
mockLoginUser.mockResolvedValue({
  message: "Welcome John Doe",
  accessToken: "access-token",
});
```

Set a rejected response:

```ts
mockLoginUser.mockRejectedValue({
  response: {
    status: 400,
    data: {
      message: "Email or password is invalid",
    },
  },
});
```

---

## Resetting Mocks

Mocks should be cleared between tests.

Example:

```ts
beforeEach(() => {
  vi.clearAllMocks();
});
```

Options:

```text
vi.clearAllMocks()
└── Clears call history

vi.resetAllMocks()
└── Clears call history and mock implementation

vi.restoreAllMocks()
└── Restores original mocked functions
```

Use the least destructive option required by the test.

---

## Testing Services

Service tests should verify:

- Correct endpoint
- Correct method
- Correct payload
- Correct response data
- Error propagation

Mock the shared Axios instance.

Example:

```ts
vi.mock("../../src/app/api", () => ({
  default: {
    post: vi.fn(),
  },
}));
```

Test:

```ts
import api from "../../src/app/api";
import { createTask } from "../../src/services/task.service";

const mockedApi = vi.mocked(api);

it("should create a task", async () => {
  mockedApi.post.mockResolvedValue({
    data: {
      message: "Task created successfully",
    },
  });

  const payload = {
    title: "Test Task",
    description: "Test Description",
    startDate: "2026-08-04",
    endDate: "2026-08-05",
    priority: "high",
  };

  const response = await createTask(payload);

  expect(mockedApi.post).toHaveBeenCalledWith("/task", payload);

  expect(response.message).toBe("Task created successfully");
});
```

---

## Testing Axios Interceptors

Interceptor tests should verify:

- Access Token is added to requests
- A `401` response starts the refresh flow
- A new Access Token is stored
- The original request is retried
- Refresh failure removes authentication
- Authentication endpoints do not cause an infinite loop

Recommended refresh flow test:

```text
Protected Request
   │
   ▼
401 Unauthorized
   │
   ▼
Refresh Token Request
   │
   ▼
New Access Token
   │
   ▼
Original Request Retried
```

Interceptor tests may require mocking Axios adapters or using a dedicated HTTP mocking library.

Because interceptor tests are more complex, prioritize component, service, validation, and Redux tests first.

---

## Testing Redux Slices

Redux slice tests should verify:

- Initial state
- Synchronous reducers
- Pending state
- Fulfilled state
- Rejected state
- Reset behavior

Example:

```ts
import taskReducer, { resetTaskState } from "../../src/redux/task/taskSlice";

describe("taskSlice", () => {
  it("should return initial state", () => {
    const state = taskReducer(undefined, {
      type: "unknown",
    });

    expect(state.tasks).toEqual([]);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it("should reset task state", () => {
    const previousState = {
      tasks: [
        {
          id: "1",
          title: "Test Task",
        },
      ],
      loading: false,
      error: null,
    };

    const state = taskReducer(previousState as never, resetTaskState());

    expect(state.tasks).toEqual([]);
  });
});
```

---

## Testing Async Thunks

Thunk tests should verify:

- The service is called
- The fulfilled payload is returned
- API errors use `rejectWithValue`
- Rejected payloads are serializable

Example:

```ts
import { configureStore } from "@reduxjs/toolkit";

import taskReducer from "../../src/redux/task/taskSlice";
import { getTasksThunk } from "../../src/redux/task/taskThunk";

vi.mock("../../src/services/task.service");

it("should fetch tasks successfully", async () => {
  const store = configureStore({
    reducer: {
      task: taskReducer,
    },
  });

  mockGetTasks.mockResolvedValue({
    data: [],
  });

  await store.dispatch(getTasksThunk());

  const state = store.getState().task;

  expect(state.loading).toBe(false);
  expect(state.tasks).toEqual([]);
});
```

---

## Testing Components with Redux

Create a reusable render helper for components that depend on Redux.

Example:

```tsx
import { configureStore } from "@reduxjs/toolkit";

import { render } from "@testing-library/react";

import { Provider } from "react-redux";

import rootReducer from "../../src/redux/rootReducer";

export const renderWithRedux = (
  component: React.ReactElement,
  preloadedState = {},
) => {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
  });

  return {
    store,

    ...render(<Provider store={store}>{component}</Provider>),
  };
};
```

Usage:

```ts
const { store } = renderWithRedux(
  <MyTaskPage />,
);
```

---

## Testing Router Components

Components using React Router hooks must be rendered inside a router.

Example:

```tsx
import { MemoryRouter } from "react-router-dom";

render(
  <MemoryRouter>
    <Login />
  </MemoryRouter>,
);
```

For route-specific tests:

```tsx
render(
  <MemoryRouter initialEntries={["/my-task"]}>
    <Routes>
      <Route path="/my-task" element={<MyTaskPage />} />
    </Routes>
  </MemoryRouter>,
);
```

---

## Testing Protected Routes

Protected Route tests should verify:

- Authenticated users can view protected content
- Unauthenticated users are redirected
- The protected child is not rendered after redirect

Example:

```tsx
vi.mock("../../src/utils/auth", () => ({
  getAccessToken: vi.fn(),
}));

it("should redirect unauthenticated users", () => {
  mockGetAccessToken.mockReturnValue(undefined);

  render(
    <MemoryRouter initialEntries={["/my-task"]}>
      <Routes>
        <Route path="/login" element={<div>Login Page</div>} />

        <Route
          path="/my-task"
          element={
            <ProtectedRoute>
              <div>Task Page</div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>,
  );

  expect(screen.getByText("Login Page")).toBeInTheDocument();

  expect(screen.queryByText("Task Page")).not.toBeInTheDocument();
});
```

---

## Testing File Upload

Use a browser `File` object.

Example:

```ts
it("should upload a profile image", async () => {
  const user = userEvent.setup();

  render(<ProfileUpload />);

  const file = new File(
    ["avatar"],
    "avatar.jpg",
    {
      type: "image/jpeg",
    },
  );

  const input =
    screen.getByLabelText(/upload/i);

  await user.upload(input, file);

  expect(input.files).toHaveLength(1);
  expect(input.files?.[0]).toBe(file);
});
```

---

## Testing Date Inputs

Use the same API date format as the application.

```text
YYYY-MM-DD
```

Example:

```ts
await user.type(screen.getByLabelText(/start date/i), "2026-08-04");
```

When using MUI Date Pickers, tests may need additional provider setup or direct validation schema testing.

---

## Testing Notifications

If notifications are managed using a custom hook or Redux slice, mock the notification function.

Example:

```ts
const notify = vi.fn();

vi.mock("../../src/hooks/useSnackbar", () => ({
  default: () => ({
    notify,
  }),
}));
```

Assertion:

```ts
expect(notify).toHaveBeenCalledWith("Task created successfully", "success");
```

Avoid asserting third-party UI library internals when the notification callback can be tested directly.

---

## Testing Error Handling

Tests should cover important error states.

Examples:

- Validation error
- Invalid credentials
- Account not activated
- API request failure
- Missing Access Token
- Refresh Token failure
- Resource not found
- Unauthorized request

Example:

```ts
it("should display login error", async () => {
  mockLoginUser.mockRejectedValue({
    response: {
      status: 400,
      data: {
        message: "Email or password is invalid",
      },
    },
  });

  // Submit login form

  expect(notify).toHaveBeenCalledWith("Email or password is invalid", "error");
});
```

---

## Test Isolation

Each test must be independent.

Tests should not rely on:

- Execution order
- State created by another test
- A mock configured in another test
- Persistent Redux data from another test

Recommended:

```ts
beforeEach(() => {
  vi.clearAllMocks();
});
```

If LocalForage is used during a test, clear the persisted state when necessary.

```ts
await localForage.clear();
```

Prefer using a non-persisted test store for most Redux component tests.

---

## Avoid Testing Third-Party Libraries

Do not test whether MUI, Formik, Yup, React Router, or Redux Toolkit work internally.

Test how Task Master uses them.

Avoid:

```text
Testing whether MUI Button triggers a native click
Testing whether Formik stores field values internally
Testing whether Redux Toolkit dispatches pending automatically
```

Prefer:

```text
Testing whether submitting the form calls the login service
Testing whether validation messages appear
Testing whether a Redux state update changes the rendered UI
```

---

## Coverage

Coverage reports help identify untested areas.

Run:

```bash
npm run test:coverage
```

Typical output:

```text
coverage/
├── index.html
├── lcov-report/
└── coverage-final.json
```

Open the HTML report:

```text
coverage/index.html
```

Coverage metrics include:

- Statements
- Branches
- Functions
- Lines

---

## Coverage Priorities

Prioritize tests for:

1. Authentication flow
2. Form validation
3. Task CRUD behavior
4. Redux reducers
5. Async thunks
6. Protected routes
7. Error handling
8. Profile updates
9. File uploads

High coverage is useful, but meaningful behavior coverage is more important than reaching a specific percentage.

---

## Recommended Minimum Coverage

A reasonable initial target:

```text
Statements : 70%
Branches   : 60%
Functions  : 70%
Lines      : 70%
```

These values are guidelines rather than strict project requirements.

Critical authentication and task logic should have stronger coverage.

---

## Coverage Configuration

Coverage thresholds may be added to `vite.config.ts`.

Example:

```ts
test: {
  globals: true,
  environment: "jsdom",
  setupFiles: ["./tests/setup.ts"],

  coverage: {
    provider: "v8",
    reporter: [
      "text",
      "html",
      "lcov",
    ],

    thresholds: {
      statements: 70,
      branches: 60,
      functions: 70,
      lines: 70,
    },
  },
},
```

The V8 coverage package may be required:

```bash
npm install --save-dev @vitest/coverage-v8
```

---

## Files Commonly Excluded from Coverage

Some files may be excluded because they contain mostly configuration.

Example:

```ts
coverage: {
  exclude: [
    "src/main.tsx",
    "src/vite-env.d.ts",
    "src/**/*.interface.ts",
    "src/**/index.ts",
    "tests/**",
  ],
},
```

Do not exclude files only to artificially increase coverage.

---

## Continuous Integration

Tests should run before deployment.

Recommended CI sequence:

```text
Install Dependencies
       │
       ▼
Run ESLint
       │
       ▼
Run Tests
       │
       ▼
Build Application
       │
       ▼
Deploy
```

Commands:

```bash
npm ci
npm run lint
npm run test -- --run
npm run build
```

A deployment should stop if tests or the build fail.

---

## Debugging Failed Tests

Useful Vitest commands:

```bash
npm test -- --reporter=verbose
```

Run one file:

```bash
npm test -- Login.test.tsx
```

Run one test:

```bash
npm test -- -t "should login successfully"
```

Run UI mode:

```bash
npm run test:ui
```

Add temporary DOM output:

```ts
screen.debug();
```

Print a specific element:

```ts
screen.debug(screen.getByRole("button"));
```

Use temporary logs only during debugging and remove them afterward.

---

## Common Testing Issues

### `window.matchMedia is not a function`

Add a `matchMedia` mock in `tests/setup.ts`.

### `ResizeObserver is not defined`

Add a `ResizeObserver` mock.

### Router Hook Error

Wrap the component in `MemoryRouter`.

### Redux Provider Error

Wrap the component in a Redux `Provider`.

### Jest DOM Matcher Missing

Import:

```ts
import "@testing-library/jest-dom";
```

and add its type to TypeScript configuration.

### Async Assertion Fails

Use `findBy` or `waitFor`.

### Mock Not Called

Verify that the mocked import path exactly matches the path used by the component.

### Test Keeps Previous Mock State

Use:

```ts
vi.clearAllMocks();
```

inside `beforeEach`.

---

## What Should Be Tested

### Authentication

- Login form rendering
- Login validation
- Successful login
- Invalid credentials
- Inactive account response
- Access Token storage
- Logout behavior
- Protected Route behavior

### Registration

- Required fields
- Invalid email
- Password rules
- Confirm password matching
- Successful submission
- Duplicate email error

### Task Management

- Task list rendering
- Create task form
- Task validation
- Successful task creation
- Task update
- Soft delete
- Restore
- Hard delete
- Status update
- Empty state
- Filter behavior

### Profile

- Profile rendering
- Profile update
- Avatar upload
- File validation
- Loading state
- Error state

### Redux

- Initial state
- Reducers
- Thunk pending state
- Thunk fulfilled state
- Thunk rejected state
- Global reset

---

## What Does Not Need to Be Tested

Avoid low-value tests such as:

- Testing constant values without logic
- Testing TypeScript interfaces
- Testing static text repeatedly
- Testing third-party library implementation
- Testing every styling class
- Testing simple index re-export files
- Testing generated Vite files

Focus on behavior that could break and affect users.

---

## Test Naming Convention

Use descriptive test names.

Recommended:

```ts
it("should display an error when the email format is invalid", () => {
  // ...
});
```

```ts
it("should redirect to login when the Access Token is missing", () => {
  // ...
});
```

Avoid:

```ts
it("login test", () => {
  // ...
});
```

```ts
it("works correctly", () => {
  // ...
});
```

---

## Test Review Checklist

Before completing a feature, verify:

- The main success scenario is tested.
- Important validation errors are tested.
- API errors are tested.
- Loading behavior is tested when relevant.
- Empty state is tested when relevant.
- Mocks are cleared between tests.
- Tests do not depend on execution order.
- Accessible queries are used.
- No unnecessary fixed delays are used.
- The test suite passes.
- Coverage has not significantly decreased.

Run:

```bash
npm run lint
npm run test -- --run
npm run build
```

---

## Testing Strategy Summary

```text
UNIT TESTS
├── Yup validation schemas
├── Redux reducers
├── Utilities
└── Data transformation helpers

COMPONENT TESTS
├── Login form
├── Register form
├── Task form
├── Protected Route
└── Reusable UI components

INTEGRATION TESTS
├── Component with Redux
├── Component with Router
├── Form submission with mocked service
└── Async thunk with mocked API

TEST TOOLS
├── Vitest
├── React Testing Library
├── User Event
├── Jest DOM
└── JSDOM

QUALITY CHECKS
├── ESLint
├── Tests
├── Coverage
└── Production build
```
