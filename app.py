from flask import Flask, render_template, request, jsonify
from datetime import datetime

app = Flask(__name__)

# Sample data storage (in-memory)
todos = []
users = []

# Route: Home page
@app.route('/')
def home():
    return render_template('index.html')

# Route: About page
@app.route('/about')
def about():
    return render_template('about.html')

# Route: Contact page
@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        data = request.get_json()
        users.append({
            'name': data.get('name'),
            'email': data.get('email'),
            'message': data.get('message'),
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        })
        return jsonify({'status': 'success', 'message': 'Message received!'})
    return render_template('contact.html')

# API Route: Get all todos
@app.route('/api/todos', methods=['GET'])
def get_todos():
    return jsonify(todos)

# API Route: Add a new todo
@app.route('/api/todos', methods=['POST'])
def add_todo():
    data = request.get_json()
    new_todo = {
        'id': len(todos) + 1,
        'title': data.get('title'),
        'completed': False,
        'created_at': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    }
    todos.append(new_todo)
    return jsonify(new_todo), 201

# API Route: Update a todo
@app.route('/api/todos/<int:todo_id>', methods=['PUT'])
def update_todo(todo_id):
    for todo in todos:
        if todo['id'] == todo_id:
            data = request.get_json()
            todo['title'] = data.get('title', todo['title'])
            todo['completed'] = data.get('completed', todo['completed'])
            return jsonify(todo)
    return jsonify({'error': 'Todo not found'}), 404

# API Route: Delete a todo
@app.route('/api/todos/<int:todo_id>', methods=['DELETE'])
def delete_todo(todo_id):
    global todos
    todos = [todo for todo in todos if todo['id'] != todo_id]
    return jsonify({'status': 'deleted'}), 204

# API Route: Get user messages
@app.route('/api/messages', methods=['GET'])
def get_messages():
    return jsonify(users)

# Error handler: 404 Not Found
@app.errorhandler(404)
def page_not_found(e):
    return render_template('404.html'), 404

# Error handler: 500 Internal Server Error
@app.errorhandler(500)
def internal_error(e):
    return render_template('500.html'), 500

if __name__ == '__main__':
    app.run(debug=True, host='localhost', port=5000)
