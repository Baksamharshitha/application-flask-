// Load todos on page load
document.addEventListener('DOMContentLoaded', function() {
    loadTodos();
    
    // Contact form handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
});

// Fetch and display todos
function loadTodos() {
    fetch('/api/todos')
        .then(response => response.json())
        .then(todos => {
            const todoList = document.getElementById('todoList');
            if (todoList) {
                todoList.innerHTML = '';
                todos.forEach(todo => {
                    addTodoElement(todo);
                });
            }
        })
        .catch(error => console.error('Error loading todos:', error));
}

// Add a new todo
function addTodo() {
    const input = document.getElementById('todoInput');
    const title = input.value.trim();

    if (title === '') {
        alert('Please enter a todo title');
        return;
    }

    fetch('/api/todos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title: title })
    })
    .then(response => response.json())
    .then(todo => {
        input.value = '';
        addTodoElement(todo);
    })
    .catch(error => console.error('Error adding todo:', error));
}

// Add todo element to the list
function addTodoElement(todo) {
    const todoList = document.getElementById('todoList');
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    li.id = `todo-${todo.id}`;
    
    li.innerHTML = `
        <span class="todo-text">${todo.title}</span>
        <div class="todo-actions">
            <button class="btn-complete" onclick="toggleTodo(${todo.id})">
                ${todo.completed ? 'Undo' : 'Done'}
            </button>
            <button class="btn-delete" onclick="deleteTodo(${todo.id})">Delete</button>
        </div>
    `;
    
    todoList.appendChild(li);
}

// Toggle todo completion status
function toggleTodo(id) {
    const todoElement = document.getElementById(`todo-${id}`);
    const isCompleted = todoElement.classList.contains('completed');

    fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ completed: !isCompleted })
    })
    .then(response => response.json())
    .then(todo => {
        loadTodos();
    })
    .catch(error => console.error('Error toggling todo:', error));
}

// Delete a todo
function deleteTodo(id) {
    if (confirm('Are you sure you want to delete this todo?')) {
        fetch(`/api/todos/${id}`, {
            method: 'DELETE'
        })
        .then(() => {
            loadTodos();
        })
        .catch(error => console.error('Error deleting todo:', error));
    }
}

// Handle contact form submission
function handleContactSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    fetch('/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: name,
            email: email,
            message: message
        })
    })
    .then(response => response.json())
    .then(data => {
        const responseDiv = document.getElementById('responseMessage');
        if (data.status === 'success') {
            responseDiv.className = 'response-message success';
            responseDiv.textContent = 'Message sent successfully! We will get back to you soon.';
            document.getElementById('contactForm').reset();
        } else {
            responseDiv.className = 'response-message error';
            responseDiv.textContent = 'Error sending message. Please try again.';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        const responseDiv = document.getElementById('responseMessage');
        responseDiv.className = 'response-message error';
        responseDiv.textContent = 'Error sending message. Please try again.';
    });
}
