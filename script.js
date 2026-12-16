// TaskFlow - Week 2 JavaScript

// Status order
const statuses = ['todo', 'doing', 'done'];

// Initial tasks
let tasks = [
    { id: 1, title: 'Finalize homepage wireframes', priority: 'high', status: 'todo' },
    { id: 2, title: 'Update team onboarding guide', priority: 'low', status: 'todo' },
    { id: 3, title: 'Build reusable dashboard cards', priority: 'medium', status: 'doing' },
    { id: 4, title: 'Review API integration plan', priority: 'high', status: 'doing' },
    { id: 5, title: 'Define project colour palette', priority: 'low', status: 'done' },
    { id: 6, title: 'Create sprint backlog', priority: 'medium', status: 'done' }
];

// HTML elements
const form = document.getElementById('add-task-form');
const titleInput = document.getElementById('task-title');
const priorityInput = document.getElementById('task-priority');
const board = document.getElementById('kanban-board');

// Render the board
function render() {
    statuses.forEach(status => {
        document.getElementById(`${status}-list`).innerHTML = '';
    });

    tasks.forEach(task => {
        const card = document.createElement('article');
        card.className = 'task-card';

        const priority = document.createElement('span');
        priority.className = `priority priority-${task.priority}`;
        priority.textContent = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);

        const top = document.createElement('div');
        top.className = 'task-card-top';

        const menu = document.createElement('span');
        menu.className = 'task-menu';
        menu.textContent = '•••';

        top.append(priority, menu);

        const heading = document.createElement('h4');
        heading.textContent = task.title;

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const currentIndex = statuses.indexOf(task.status);

        if (currentIndex > 0) {
            const leftButton = document.createElement('button');
            leftButton.type = 'button';
            leftButton.textContent = '← Move Left';
            leftButton.dataset.action = 'left';
            leftButton.dataset.id = task.id;
            actions.appendChild(leftButton);
        }

        if (currentIndex < statuses.length - 1) {
            const rightButton = document.createElement('button');
            rightButton.type = 'button';
            rightButton.textContent = 'Move Right →';
            rightButton.dataset.action = 'right';
            rightButton.dataset.id = task.id;
            actions.appendChild(rightButton);
        }

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.textContent = 'Delete';
        deleteButton.dataset.action = 'delete';
        deleteButton.dataset.id = task.id;
        actions.appendChild(deleteButton);

        card.append(top, heading, actions);

        document.getElementById(`${task.status}-list`).appendChild(card);
    });

    // Update column counts
    statuses.forEach(status => {
        const count = tasks.filter(task => task.status === status).length;
        document.getElementById(`${status}-count`).textContent = count;
        document.getElementById(`${status}-count`).setAttribute('aria-label', `${count} tasks`);
    });

    // Update total task count
    document.getElementById('active-task-count').textContent =
        `${tasks.length} active tasks`;
}

// Add a new task
form.addEventListener('submit', function(event) {
    event.preventDefault();

    const title = titleInput.value.trim();

    if (!title) {
        alert('Please enter a task title.');
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        priority: priorityInput.value,
        status: 'todo'
    };

    tasks.push(newTask);

    form.reset();
    render();
});

// Handle board button clicks using event delegation
board.addEventListener('click', function(event) {
    const button = event.target.closest('button[data-action]');

    if (!button || !board.contains(button)) {
        return;
    }

    const taskId = Number(button.dataset.id);
    const action = button.dataset.action;

    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return;
    }

    if (action === 'delete') {
        if (confirm('Are you sure you want to delete this task?')) {
            tasks = tasks.filter(task => task.id !== taskId);
        }
    }

    if (action === 'left' || action === 'right') {
        const currentIndex = statuses.indexOf(task.status);

        const newIndex = action === 'left'
            ? currentIndex - 1
            : currentIndex + 1;

        if (newIndex >= 0 && newIndex < statuses.length) {
            task.status = statuses[newIndex];
        }
    }

    render();
});

// Display initial tasks
render();