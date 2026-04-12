// todo.js - Interactive Task Manager for SynergiaAI

document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('new-task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const taskCounter = document.getElementById('task-counter');

    if (!taskList) return;

    let tasks = JSON.parse(localStorage.getItem('synergia_tasks')) || [
        { id: 1, text: "Complete DBMS Assignment", completed: false },
        { id: 2, text: "Review React concepts", completed: true },
        { id: 3, text: "Prepare for Math Quiz", completed: false }
    ];

    function saveTasks() {
        localStorage.setItem('synergia_tasks', JSON.stringify(tasks));
        renderTasks();
    }

    function renderTasks() {
        taskList.innerHTML = '';
        let completedCount = 0;

        tasks.forEach(task => {
            if (task.completed) completedCount++;

            const li = document.createElement('li');
            li.style.display = 'flex';
            li.style.alignItems = 'center';
            li.style.justifyContent = 'space-between';
            li.style.padding = '0.75rem';
            li.style.backgroundColor = 'var(--bg-color)';
            li.style.borderRadius = '8px';
            li.style.border = '1px solid var(--border-color)';
            li.style.transition = 'all 0.2s';
            
            // Checkbox and Text container
            const leftDiv = document.createElement('div');
            leftDiv.style.display = 'flex';
            leftDiv.style.alignItems = 'center';
            leftDiv.style.gap = '10px';
            leftDiv.style.overflow = 'hidden';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = task.completed;
            checkbox.style.cursor = 'pointer';
            checkbox.style.minWidth = '16px';
            checkbox.style.minHeight = '16px';
            checkbox.onchange = () => toggleTask(task.id);

            const span = document.createElement('span');
            span.textContent = task.text;
            span.style.color = task.completed ? 'var(--text-secondary)' : 'var(--text-primary)';
            span.style.textDecoration = task.completed ? 'line-through' : 'none';
            span.style.fontSize = '0.9rem';
            span.style.whiteSpace = 'nowrap';
            span.style.overflow = 'hidden';
            span.style.textOverflow = 'ellipsis';
            span.style.maxWidth = '200px'; // Prevent breaking UI

            // Delete button
            const delBtn = document.createElement('button');
            delBtn.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
            delBtn.style.background = 'none';
            delBtn.style.border = 'none';
            delBtn.style.color = 'var(--text-secondary)';
            delBtn.style.cursor = 'pointer';
            delBtn.style.padding = '5px';
            delBtn.style.fontSize = '0.9rem';
            delBtn.onmouseover = () => delBtn.style.color = 'var(--danger-color)';
            delBtn.onmouseout = () => delBtn.style.color = 'var(--text-secondary)';
            delBtn.onclick = () => deleteTask(task.id);

            leftDiv.appendChild(checkbox);
            leftDiv.appendChild(span);
            li.appendChild(leftDiv);
            li.appendChild(delBtn);

            taskList.appendChild(li);
        });

        // Update counter
        if (tasks.length === 0) {
            taskCounter.textContent = 'No tasks yet';
        } else {
            taskCounter.textContent = `${completedCount}/${tasks.length} Done`;
        }
    }

    window.toggleTask = function(id) {
        tasks = tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
        saveTasks();
    }

    window.deleteTask = function(id) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
    }

    addTaskBtn.addEventListener('click', () => {
        const text = taskInput.value.trim();
        if (text) {
            tasks.push({
                id: Date.now(),
                text: text,
                completed: false
            });
            taskInput.value = '';
            saveTasks();
        }
    });

    // Initial render
    renderTasks();
});
