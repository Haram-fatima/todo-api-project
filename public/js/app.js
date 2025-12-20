// Global variables
let currentFilter = 'all';
let currentPriority = 'medium';
let allTodos = [];
let editingTodoId = null;

// API Base URL
const API_BASE_URL = window.location.origin.includes('localhost') 
    ? 'http://localhost:3000/api' 
    : '/api';

// DOM Elements
const todosList = document.getElementById('todosList');
const todoForm = document.getElementById('todoForm');
const todoFormElement = document.getElementById('todoFormElement');
const searchInput = document.getElementById('searchInput');
const categoryTitle = document.getElementById('categoryTitle');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadTodos();
    setupEventListeners();
    updateUserInfo();
});

// Setup event listeners
function setupEventListeners() {
    // Todo form submission
    todoFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        saveTodo();
    });

    // Load initial data
    updateCategoryCounts();
}

// Load todos from API
async function loadTodos() {
    try {
        const response = await fetch(`${API_BASE_URL}/todos`);
        const result = await response.json();
        
        if (result.success) {
            allTodos = result.data;
            displayTodos(allTodos);
            updateCategoryCounts();
        } else {
            showError('Failed to load todos');
        }
    } catch (error) {
        console.error('Error loading todos:', error);
        showError('Network error. Please check your connection.');
    }
}

// Display todos in the UI
function displayTodos(todos) {
    if (todos.length === 0) {
        todosList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-clipboard-list"></i>
                <h3>No todos found</h3>
                <p>${currentFilter === 'all' ? 'Add your first todo to get started!' : 'No todos in this category'}</p>
                <button onclick="showAddForm()" class="add-first-btn">
                    <i class="fas fa-plus"></i> Add New Todo
                </button>
            </div>
        `;
        return;
    }

    todosList.innerHTML = todos.map(todo => createTodoCard(todo)).join('');
    
    // Add event listeners to new elements
    document.querySelectorAll('.complete-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', toggleComplete);
    });
    
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', editTodo);
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', deleteTodo);
    });
}

// Create todo card HTML
function createTodoCard(todo) {
    const createdAt = new Date(todo.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    const priorityClass = `priority-${todo.priority || 'medium'}`;
    const priorityText = (todo.priority || 'medium').charAt(0).toUpperCase() + (todo.priority || 'medium').slice(1);
    
    return `
        <div class="todo-card ${todo.completed ? 'completed' : ''}" data-id="${todo._id}">
            <div class="todo-header">
                <div class="todo-title">${todo.title}</div>
                <div class="todo-actions">
                    <button class="action-btn edit-btn" data-id="${todo._id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" data-id="${todo._id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            
            ${todo.description ? `<div class="todo-description">${todo.description}</div>` : ''}
            
            <div class="todo-meta">
                <span class="todo-category">${todo.category || 'General'}</span>
                <span class="priority-badge ${priorityClass}">${priorityText} Priority</span>
            </div>
            
            <div class="todo-footer">
                <div class="todo-date">
                    <i class="far fa-calendar"></i> ${createdAt}
                </div>
                <div class="todo-status">
                    <label class="checkbox-container">
                        <input type="checkbox" 
                               class="complete-checkbox" 
                               data-id="${todo._id}" 
                               ${todo.completed ? 'checked' : ''}>
                        <span class="checkbox-label">${todo.completed ? 'Completed' : 'Mark Complete'}</span>
                    </label>
                </div>
            </div>
        </div>
    `;
}

// Show add/edit form
function showAddForm(todo = null) {
    editingTodoId = todo ? todo._id : null;
    
    // Fill form if editing
    if (todo) {
        document.getElementById('todoId').value = todo._id;
        document.getElementById('title').value = todo.title;
        document.getElementById('description').value = todo.description || '';
        document.getElementById('category').value = todo.category || 'general';
        setPriority(todo.priority || 'medium');
        document.querySelector('.todo-form h3').innerHTML = '<i class="fas fa-edit"></i> Edit Todo';
    } else {
        resetForm();
        document.querySelector('.todo-form h3').innerHTML = '<i class="fas fa-edit"></i> Add New Todo';
    }
    
    todoForm.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Hide form
function hideForm() {
    todoForm.style.display = 'none';
    resetForm();
}

// Reset form
function resetForm() {
    editingTodoId = null;
    document.getElementById('todoId').value = '';
    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
    document.getElementById('category').value = 'general';
    setPriority('medium');
}

// Set priority
function setPriority(priority) {
    currentPriority = priority;
    document.getElementById('priority').value = priority;
    
    // Update button styles
    document.querySelectorAll('.priority-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.querySelector(`.priority-btn.${priority}`).classList.add('active');
}

// Save todo (create or update)
async function saveTodo() {
    const todoData = {
        title: document.getElementById('title').value.trim(),
        description: document.getElementById('description').value.trim(),
        category: document.getElementById('category').value,
        priority: document.getElementById('priority').value
    };

    if (!todoData.title) {
        alert('Title is required');
        return;
    }

    try {
        let response;
        
        if (editingTodoId) {
            // Update existing todo
            response = await fetch(`${API_BASE_URL}/todos/${editingTodoId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(todoData)
            });
        } else {
            // Create new todo
            response = await fetch(`${API_BASE_URL}/todos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(todoData)
            });
        }

        const result = await response.json();
        
        if (result.success) {
            hideForm();
            loadTodos();
            showSuccess(editingTodoId ? 'Todo updated successfully!' : 'Todo created successfully!');
        } else {
            showError(result.error || 'Failed to save todo');
        }
    } catch (error) {
        console.error('Error saving todo:', error);
        showError('Network error. Please check your connection.');
    }
}

// Toggle todo complete status
async function toggleComplete(e) {
    const todoId = e.target.dataset.id;
    const isCompleted = e.target.checked;
    
    try {
        const response = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ completed: isCompleted })
        });

        const result = await response.json();
        
        if (result.success) {
            loadTodos();
            showSuccess(`Todo marked as ${isCompleted ? 'completed' : 'pending'}!`);
        } else {
            showError(result.error || 'Failed to update todo');
            e.target.checked = !isCompleted; // Revert checkbox
        }
    } catch (error) {
        console.error('Error updating todo:', error);
        showError('Network error. Please check your connection.');
        e.target.checked = !isCompleted; // Revert checkbox
    }
}

// Edit todo
function editTodo(e) {
    const todoId = e.currentTarget.dataset.id;
    const todo = allTodos.find(t => t._id === todoId);
    
    if (todo) {
        showAddForm(todo);
    }
}

// Delete todo
async function deleteTodo(e) {
    const todoId = e.currentTarget.dataset.id;
    
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
            method: 'DELETE'
        });

        const result = await response.json();
        
        if (result.success) {
            loadTodos();
            showSuccess('Todo deleted successfully!');
        } else {
            showError(result.error || 'Failed to delete todo');
        }
    } catch (error) {
        console.error('Error deleting todo:', error);
        showError('Network error. Please check your connection.');
    }
}

// Filter todos by category
function filterTodos(filter) {
    currentFilter = filter;
    
    // Update active category in sidebar
    document.querySelectorAll('.categories li').forEach(li => {
        li.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    // Update category title
    const titles = {
        'all': 'All Tasks',
        'pending': 'Pending Tasks',
        'completed': 'Completed Tasks',
        'important': 'Important Tasks'
    };
    categoryTitle.innerHTML = `<i class="fas fa-tasks"></i> ${titles[filter]}`;
    
    // Filter todos
    let filteredTodos = allTodos;
    
    switch (filter) {
        case 'pending':
            filteredTodos = allTodos.filter(todo => !todo.completed);
            break;
        case 'completed':
            filteredTodos = allTodos.filter(todo => todo.completed);
            break;
        case 'important':
            filteredTodos = allTodos.filter(todo => todo.priority === 'high');
            break;
    }
    
    displayTodos(filteredTodos);
}

// Search todos
function searchTodos() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (!searchTerm) {
        filterTodos(currentFilter);
        return;
    }
    
    const filteredTodos = allTodos.filter(todo => 
        todo.title.toLowerCase().includes(searchTerm) ||
        (todo.description && todo.description.toLowerCase().includes(searchTerm))
    );
    
    displayTodos(filteredTodos);
}

// Update category counts
function updateCategoryCounts() {
    const total = allTodos.length;
    const pending = allTodos.filter(todo => !todo.completed).length;
    const completed = allTodos.filter(todo => todo.completed).length;
    const important = allTodos.filter(todo => todo.priority === 'high').length;
    
    document.getElementById('count-all').textContent = total;
    document.getElementById('count-pending').textContent = pending;
    document.getElementById('count-completed').textContent = completed;
    document.getElementById('count-important').textContent = important;
}

// Update user info (simulated - in real app, get from backend)
function updateUserInfo() {
    // In a real app, you would get this from authentication
    const username = localStorage.getItem('username') || 'Todo User';
    const email = localStorage.getItem('email') || 'user@todoapp.com';
    
    document.getElementById('username').textContent = `Welcome, ${username}!`;
    document.getElementById('userEmail').textContent = email;
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('username');
        localStorage.removeItem('email');
        window.location.href = '/login.html'; // In real app, redirect to login
    }
}

// Show success message
function showSuccess(message) {
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification success';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Show error message
function showError(message) {
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification error';
    notification.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ef4444;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
