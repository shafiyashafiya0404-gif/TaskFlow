# TaskFlow

TaskFlow is a lightweight Kanban task management application for organizing work across To Do, In Progress, and Done. It runs in a modern browser without a build step or framework.

## Technologies

- HTML5
- CSS3 (Grid, Flexbox, responsive media queries)
- Vanilla JavaScript and the HTML Drag and Drop API
- Browser LocalStorage
- GitHub Pages (deployment target)

## Features

### Week 1

- Responsive dashboard and three-column Kanban board
- Create-task form with Low, Medium, and High priorities
- Starter tasks and distinct priority styling

### Week 2

- Create, move, and delete tasks
- Move Left and Move Right controls with delete confirmation
- Dynamic column and active task counts
- Task title validation

### Week 3

- Save tasks in LocalStorage and restore them on reload
- Search tasks by title
- Import five sample tasks from the JSONPlaceholder API

### Week 4

- Drag task cards between all three Kanban columns
- Visual feedback for the card being dragged and the target column
- Keyboard-accessible Move Left, Move Right, and Delete controls
- Visible keyboard focus indicators
- Responsive layout for desktop, tablet, and mobile

## Run locally

1. Clone or download this repository.
2. Open `index.html` in a modern web browser.
3. Use the board to add, search, import, move, and delete tasks.

The sample-task import requires an internet connection. Other core features run locally, and tasks are stored in the browser's LocalStorage.

## Screenshot

_Screenshot placeholder — add a current application screenshot here._

## Deployment

Live site: _Not deployed yet. A URL will be added after GitHub Pages deployment is verified._

To prepare GitHub Pages:

1. In the repository's **Settings → Pages**, choose **Deploy from a branch**.
2. Select the `main` branch and the repository root (`/`) as the source.
3. Save, wait for the Pages deployment to finish, and verify the published site before adding its URL above.

The project uses relative asset paths and does not require a build step, so it can be served directly from the repository root.

## Repository

[TaskFlow on GitHub](https://github.com/shafiyashafiya0404-gif/TaskFlow)