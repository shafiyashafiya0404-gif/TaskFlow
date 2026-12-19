// TaskFlow - Week 3 JavaScript

// Status order
const statuses = ['todo', 'doing', 'done'];

// Default tasks
const defaultTasks = [
    { id: 1, title: 'Finalize homepage wireframes', priority: 'high', status: 'todo' },
    { id: 2, title: 'Update team onboarding guide', priority: 'low', status: 'todo' },
    { id: 3, title: 'Build reusable dashboard cards', priority: 'medium', status: 'doing' },
    { id: 4, title: 'Review API integration plan', priority: 'high', status: 'doing' },
    { id: 5, title: 'Define project colour palette', priority: 'low', status: 'done' },
    { id: 6, title: 'Create sprint backlog', priority: 'medium', status: 'done' }
];

// Load tasks from localStorage
let tasks;
let taskLoadMessage = '';

try {
    const savedTasks = localStorage.getItem('taskflowTasks');
    if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks);
        if (Array.isArray(parsedTasks)) {
            tasks = parsedTasks;
        } else {
            tasks = defaultTasks;
            taskLoadMessage = 'Saved tasks were invalid. Starter tasks have been loaded.';
        }
    } else {
        tasks = defaultTasks;
    }
} catch (error) {
    tasks = defaultTasks;
    taskLoadMessage = 'Saved tasks could not be loaded. Starter tasks have been loaded.';
}

// Save tasks
function saveTasks() {
    try {
        localStorage.setItem('taskflowTasks', JSON.stringify(tasks));
        if (taskMessage) {
            taskMessage.textContent = '';
        }
        return true;
    } catch (error) {
        console.error('Unable to save tasks:', error);
        if (taskMessage) {
            taskMessage.textContent =
                'Tasks could not be saved in this browser. Check storage settings and try again.';
        }
        return false;
    }
}

// HTML elements
const form = document.getElementById('add-task-form');
const titleInput = document.getElementById('task-title');
const priorityInput = document.getElementById('task-priority');
const board = document.getElementById('kanban-board');

// Search and import elements
const searchInput = document.getElementById('task-search');
const importButton = document.getElementById('import-tasks');
const importMessage = document.getElementById('import-message');
const taskMessage = document.getElementById('task-message');

if (taskLoadMessage && taskMessage) {
    taskMessage.textContent = taskLoadMessage;
}

// Render board
function render() {
    statuses.forEach(status => {
        document.getElementById(`${status}-list`).innerHTML = '';
    });

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : '';

    const visibleTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(searchText)
    );

    visibleTasks.forEach(task => {
        const card = document.createElement('article');
        card.className = 'task-card';
        card.draggable = true;
        card.dataset.id = String(task.id);
        card.setAttribute('aria-label', `Task: ${task.title}. Drag to change status.`);

        const priority = document.createElement('span');
        priority.className = `priority priority-${task.priority}`;
        priority.textContent =
            task.priority.charAt(0).toUpperCase() + task.priority.slice(1);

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
            leftButton.dataset.id = String(task.id);
            leftButton.setAttribute('aria-label', `Move "${task.title}" to the previous status`);
            actions.appendChild(leftButton);
        }

        if (currentIndex < statuses.length - 1) {
            const rightButton = document.createElement('button');
            rightButton.type = 'button';
            rightButton.textContent = 'Move Right →';
            rightButton.dataset.action = 'right';
            rightButton.dataset.id = String(task.id);
            rightButton.setAttribute('aria-label', `Move "${task.title}" to the next status`);
            actions.appendChild(rightButton);
        }

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.textContent = 'Delete';
        deleteButton.dataset.action = 'delete';
        deleteButton.dataset.id = String(task.id);
        deleteButton.setAttribute('aria-label', `Delete "${task.title}"`);

        actions.appendChild(deleteButton);

        card.append(top, heading, actions);

        const list = document.getElementById(`${task.status}-list`);

        if (list) {
            list.appendChild(card);
        }
    });

    // Update column counts
    statuses.forEach(status => {
        const count = tasks.filter(task => task.status === status).length;

        document.getElementById(`${status}-count`).textContent = count;

        document.getElementById(`${status}-count`)
            .setAttribute('aria-label', `${count} tasks`);
    });

    // Update total task count
    document.getElementById('active-task-count').textContent =
        `${tasks.length} active tasks`;
}

function findTaskById(id) {
    if (typeof id !== 'string' || id.trim() === '') {
        return undefined;
    }

    return tasks.find(task =>
        task && task.id !== undefined && task.id !== null &&
        String(task.id) === id
    );
}

// Add new task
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

    saveTasks();
    form.reset();
    render();
});

// Handle board buttons
board.addEventListener('click', function(event) {
    const button = event.target.closest('button[data-action]');

    if (!button || !board.contains(button)) {
        return;
    }

    const taskId = button.dataset.id;
    const action = button.dataset.action;

    const task = findTaskById(taskId);

    if (!task) {
        return;
    }

    if (action === 'delete') {
        if (confirm('Are you sure you want to delete this task?')) {
            tasks = tasks.filter(item => item !== task);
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

    saveTasks();
    render();
});

function getDropColumn(target) {
    if (!(target instanceof Element)) {
        return null;
    }

    return target.closest('.kanban-column[data-status]');
}

function clearDragFeedback() {
    board.querySelectorAll('.kanban-column.drag-over, .task-card.is-dragging')
        .forEach(element => {
            element.classList.remove('drag-over', 'is-dragging');
        });
}

// Drag-and-drop is delegated so it continues to work after each board render.
board.addEventListener('dragstart', function(event) {
    const card = event.target.closest('.task-card[draggable="true"]');

    if (!card || !board.contains(card) || !findTaskById(card.dataset.id)) {
        event.preventDefault();
        return;
    }

    event.dataTransfer.setData('text/plain', card.dataset.id);
    event.dataTransfer.effectAllowed = 'move';
    card.classList.add('is-dragging');
});

board.addEventListener('dragover', function(event) {
    const column = getDropColumn(event.target);

    if (column) {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }
});

board.addEventListener('dragenter', function(event) {
    const column = getDropColumn(event.target);

    if (column) {
        event.preventDefault();
        column.classList.add('drag-over');
    }
});

board.addEventListener('dragleave', function(event) {
    const column = getDropColumn(event.target);

    if (column && (!event.relatedTarget || !column.contains(event.relatedTarget))) {
        column.classList.remove('drag-over');
    }
});

board.addEventListener('drop', function(event) {
    const column = getDropColumn(event.target);

    if (!column) {
        return;
    }

    event.preventDefault();
    const task = findTaskById(event.dataTransfer.getData('text/plain'));
    const newStatus = column.dataset.status;
    clearDragFeedback();

    if (!task || !statuses.includes(newStatus) || task.status === newStatus) {
        return;
    }

    task.status = newStatus;
    saveTasks();
    render();
});

board.addEventListener('dragend', clearDragFeedback);

// Import sample tasks from API
if (importButton) {
    importButton.addEventListener('click', async function() {
        importButton.disabled = true;
        importButton.textContent = 'Importing...';

        if (importMessage) {
            importMessage.textContent = 'Loading sample tasks...';
        }

        try {
            const response = await fetch(
                'https://jsonplaceholder.typicode.com/todos?_limit=5'
            );

            if (!response.ok) {
                throw new Error('Failed to fetch sample tasks.');
            }

            const data = await response.json();
            if (!Array.isArray(data) || data.length !== 5 ||
                data.some(item => !item || typeof item.title !== 'string' ||
                    typeof item.completed !== 'boolean')) {
                throw new Error('The sample task response did not contain five valid tasks.');
            }

            const importedTasks = data.map(item => ({
                id: Date.now() + item.id,
                title: item.title,
                priority: 'medium',
                status: item.completed ? 'done' : 'todo'
            }));

            tasks.push(...importedTasks);

            saveTasks();
            render();

            if (importMessage) {
                importMessage.textContent =
                    `Successfully imported ${importedTasks.length} sample tasks!`;
            }

        } catch (error) {
            console.error('Import error:', error);

            if (importMessage) {
                importMessage.textContent =
                    'Unable to import tasks. Please check your internet connection and try again.';
            }

        } finally {
            importButton.disabled = false;
            importButton.textContent = 'Import Sample Tasks';
        }
    });
}

// Live search
if (searchInput) {
    searchInput.addEventListener('input', render);
}

// Display initial tasks
render();