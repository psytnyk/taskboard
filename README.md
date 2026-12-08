# TaskBoard — a Trello-style task manager

TaskBoard is a Kanban-style task manager built with React. Tasks live on a board made of columns, can be dragged between them, assigned to users and tracked with completion statistics. The user can switch between a light and a dark theme, change the board background, and create their own columns.

![App screenshot](./Screenshot.png)

**Live demo:** (https://psytnyk.github.io/taskboard/)

## Table of contents

- [Features](#features)
- [Data and API](#data-and-api)
- [How to run the project](#how-to-run-the-project)
- [Project structure](#project-structure)
- [How the app works](#how-the-app-works)

## Features

**Board**
- Kanban board with three default columns: *To Do*, *In Progress* and *Done*
- Create your own columns with the **+** button in the bottom-right corner
- Mark a custom column as "completed", so its cards count as done
- Delete columns (with confirmation)
- Drag and drop cards between columns and reorder them inside a column

**Tasks**
- Create, edit and delete tasks through a form with validation and error messages
- Each task has a title, an optional description, an assignee and a column
- Assign tasks to one of 5 users loaded from the API

**Search and filters**
- Search tasks by title
- Filter by status: *All / Done / Not done*
- Filter by assignee

**Users and statistics**
- Users page with the overall percentage of completed tasks and the percentage for each user
- Personal user page with the user's tasks and their completion progress

**Appearance**
- Light and dark theme switcher
- Board background picker: six gradients or any custom color
- Responsive layout for desktop and mobile
- Loading, error and empty states for data fetched from the API

**Persistence**
- Tasks, columns, users, theme and background are saved in `localStorage` and survive a page reload

## Data and API

The app uses the public [DummyJSON](https://dummyjson.com) API:

- `GET /todos` — the initial list of tasks
- `GET /users` — 5 users who can be assigned to tasks
- `POST /todos/add`, `PUT /todos/:id`, `DELETE /todos/:id` — requests sent when tasks are created, edited or deleted

DummyJSON only **simulates** changes: it answers successfully but does not store anything on the server. For this reason, the real data is kept in the application state and synchronized with `localStorage`. The API is called on the first visit; after that the saved data is used.

All requests live in `src/services/api.js`; components never call `fetch` directly.

## How to run the project

### Requirements

- [Node.js](https://nodejs.org) 18 or newer (npm is installed together with it)
- [Git](https://git-scm.com)

Check the installed versions:

```bash
node -v
npm -v
```

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/psytnyk/taskboard.git
   cd taskboard
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create the environment file**

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell use `copy .env.example .env`.

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open the app** in your browser at the address printed in the terminal, usually <http://localhost:5173>.

## Project structure

```
taskboard/
├── .env.example            Template of environment variables
├── .gitignore
├── index.html              HTML entry page
├── package.json
├── vite.config.js          Vite configuration
└── src/
    ├── main.jsx            App entry: router and state provider
    ├── App.jsx             Layout and routes
    ├── constants.js        Default columns and board backgrounds
    ├── styles.css          Global styles, light and dark themes
    ├── components/
    │   ├── Avatar.jsx
    │   ├── BackgroundPicker.jsx
    │   ├── Column.jsx
    │   ├── ColumnForm.jsx
    │   ├── Header.jsx
    │   ├── Progress.jsx
    │   ├── Status.jsx      Loading / error / empty states
    │   ├── TaskCard.jsx
    │   └── TaskForm.jsx
    ├── context/
    │   └── BoardContext.jsx    Application state and localStorage sync
    ├── hooks/
    │   └── useLocalStorage.js
    ├── pages/
    │   ├── BoardPage.jsx
    │   ├── UsersPage.jsx
    │   └── UserPage.jsx
    └── services/
        └── api.js          All API requests
```

Pages: **Board** (`/`), **Users and statistics** (`/users`), **User** (`/users/:id`).

## How the app works

- **State.** `BoardContext` stores tasks, columns, users, the theme and the background. Components read and update them through the `useBoard()` hook.
- **Persistence.** The custom `useLocalStorage` hook works like `useState` but also saves the value in `localStorage`, so the data is restored after a reload.
- **Columns.** A task refers to its column by `status` (the column id). A column has a `done` flag; a task is considered completed when its column is marked as done. This is what the *Done / Not done* filter and the statistics rely on.
- **Drag and drop.** When a card is dropped, `moveTask` changes its column and its position in the list.
- **Statistics.** The `Progress` component receives a list of tasks and calculates the percentage of completed ones.
- **Validation.** Forms are controlled components. Errors appear under the fields and block submission until fixed.
