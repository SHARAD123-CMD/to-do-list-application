class TodoApp {
    constructor() {
        this.taskInput = document.getElementById('taskInput');
        this.addBtn = document.getElementById('addBtn');
        this.taskList = document.getElementById('taskList');
        this.taskCount = document.getElementById('taskCount');
        
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.init();
    }
    
    init() {
        this.renderTasks();
        this.updateTaskCount();
        this.bindEvents();
        this.taskInput.focus();
    }
    
    bindEvents() {
        this.addBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        this.taskInput.addEventListener('input', () => {
            this.addBtn.disabled = this.taskInput.value.trim() === '';
        });
    }
    
    addTask() {
        const text = this.taskInput.value.trim();
        if (text === '') return;
        
        const task = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.tasks.unshift(task);
        this.saveTasks();
        this.renderTasks();
        this.updateTaskCount();
        this.taskInput.value = '';
        this.addBtn.disabled = true;
        this.taskInput.focus();
    }
    
    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.renderTasks();
        this.updateTaskCount();
    }
    
    toggleTask(id) {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.renderTasks();
            this.updateTaskCount();
        }
    }
    
    renderTasks() {
        if (this.tasks.length === 0) {
            this.taskList.innerHTML = '<div class="empty-state">No tasks yet. Add one above! 🎉</div>';
            return;
        }
        
        this.taskList.innerHTML = this.tasks.map(task => `
            <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                <button class="delete-btn" title="Delete task">×</button>
            </li>
        `).join('');
        
        // Bind event listeners to new elements
        this.taskList.querySelectorAll('.task-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                this.toggleTask(parseInt(e.target.closest('.task-item').dataset.id));
            });
        });
        
        this.taskList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = parseInt(e.target.closest('.task-item').dataset.id);
                if (confirm('Are you sure you want to delete this task?')) {
                    this.deleteTask(taskId);
                }
            });
        });
    }
    
    updateTaskCount() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        this.taskCount.textContent = `${total} task${total !== 1 ? 's' : ''} (${completed} completed)`;
    }
    
    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});



