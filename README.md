# Creative Upaay Dashboard

A task management dashboard built with React, Redux, localStorage, and react-beautiful-dnd.
This dashboard allows you to add, edit, delete, drag & drop tasks, filter them by status and category, and view filtered tasks in a professional layout.

## Features

1. Drag & Drop tasks between columns (To Do, In Progress, Done)

2. Add Task using a modal form with:

     * Title, Description
     * Status, Category, Priority
     * Comments, Files

3. Edit Task with pre-filled modal

4. Delete Task with confirmation

5. Filter Tasks by Category and Status

6. Show Selected Items section dynamically updates with filtered tasks

7. Floating Add Button for quick task creation

8. Redux + localStorage for state persistence

9. Professional UI with card layout and color-coded status & categories

## Tech Stack

* Frontend: React.js

* State Management: Redux Toolkit

* Persistence: localStorage

* Drag & Drop: @hello-pangea/dnd (fork of react-beautiful-dnd)

* Styling: CSS (modularized per component)

## Project Structure

creative-upaay-dashboard/
│
├─ src/
│  ├─ components/
│  │  ├─ TaskColumn/
│  │  ├─ TaskCard/
│  │  ├─ AddTaskModal/
│  │  ├─ FilterPanel/
│  │  └─ ShowSelectedItems/
│  ├─ data/
│  │  └─ tasks.js
│  ├─ redux/
│  │  ├─ store.js
│  │  ├─ tasksSlice.js
│  │  └─ filtersSlice.js
│  ├─ utils/
│  │  └─ localStorage.js
│  ├─ App.js
│  ├─ App.css
│  └─ index.js
└─ package.json

## Installation

1. Clone the repository:

git clone https://github.com/KANIMOZHIKALIMUTHU/kmkk-dashboard-ui
cd creative-upaay-dashboard


2. Install dependencies:

npm install


3. Start the development server:

npm start


Open http://localhost:3000 to view it in the browser.

## Usage

1. Click + Add Task to create a new task.

2. Drag tasks between columns to change status.

3. Click Edit on a task card to modify it.

4. Click Delete to remove a task.

5. Use the Filter Panel to filter tasks by category or status.

6. The Show Selected Items section displays the current filtered tasks.

7. All changes are saved in localStorage and persist on page refresh.

## Dependencies

1. react: ^18.x

2. react-dom: ^18.x

3. react-redux: ^8.x

4. @reduxjs/toolkit: ^1.x

5. @hello-pangea/dnd: ^13.x

## Customization

1. Update src/data/tasks.js to add initial sample tasks.

2. Customize colors for status and category in TaskCard/index.js.

3. Modify styling per your Figma design in component CSS files.

## Live Link

https://kmkk-dashboard-ui.netlify.app