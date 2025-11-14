# Flask Practice Application

A small, beginner-friendly Flask web application for learning Flask fundamentals.

## Features

✨ **Key Features:**
- **Home Page**: Introduction and feature overview
- **Todo Manager**: Create, update, and delete todos (in-memory storage)
- **Contact Form**: Submit contact messages
- **About Page**: Learn about Flask basics
- **REST API**: Endpoints for todo management
- **Error Handling**: Custom 404 and 500 error pages
- **Responsive Design**: Mobile-friendly UI

## Project Structure

```
application(flask)/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── templates/            # HTML templates
│   ├── base.html        # Base template with navigation
│   ├── index.html       # Home page with todo manager
│   ├── about.html       # About Flask page
│   ├── contact.html     # Contact form page
│   ├── 404.html         # 404 error page
│   └── 500.html         # 500 error page
└── static/              # Static files
    ├── css/
    │   └── style.css    # Application styles
    └── js/
        └── script.js    # Frontend JavaScript
```

## Installation & Setup

### 1. Create a Virtual Environment

```bash
python -m venv venv
```

### 2. Activate the Virtual Environment

**On Windows (PowerShell):**
```powershell
.\venv\Scripts\Activate.ps1
```

**On Windows (Command Prompt):**
```cmd
venv\Scripts\activate.bat
```

**On macOS/Linux:**
```bash
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

## Running the Application

```bash
python app.py
```

The application will start on `http://localhost:5000`

## Features to Learn

### 1. **Basic Routing**
```python
@app.route('/')
def home():
    return render_template('index.html')
```

### 2. **Template Inheritance**
Templates extend from `base.html` for consistent layout and navigation.

### 3. **Form Handling**
Contact form demonstrates POST request handling and JSON response.

### 4. **REST API Endpoints**
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/<id>` - Update todo
- `DELETE /api/todos/<id>` - Delete todo

### 5. **Error Handling**
Custom error handlers for 404 and 500 errors.

### 6. **Frontend-Backend Integration**
JavaScript makes fetch requests to Flask API endpoints.

## API Endpoints

### Todos
- **GET** `/api/todos` - Retrieve all todos
- **POST** `/api/todos` - Create a new todo
- **PUT** `/api/todos/<todo_id>` - Update a todo
- **DELETE** `/api/todos/<todo_id>` - Delete a todo

### Messages
- **GET** `/api/messages` - Retrieve all contact messages
- **POST** `/contact` - Submit a contact message

## Example API Usage

### Get todos:
```bash
curl http://localhost:5000/api/todos
```

### Create a todo:
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Flask"}'
```

### Update a todo:
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Delete a todo:
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## Learning Topics Covered

- ✅ Route definition and HTTP methods
- ✅ Template rendering with Jinja2
- ✅ Template inheritance and base templates
- ✅ Static file serving (CSS, JavaScript)
- ✅ JSON API responses
- ✅ Form submission and handling
- ✅ Error handling and custom error pages
- ✅ Frontend-backend communication with fetch API
- ✅ Request/response handling
- ✅ In-memory data storage

## Next Steps for Learning

1. **Add a Database**: Replace in-memory storage with SQLAlchemy and SQLite
2. **User Authentication**: Implement login/logout functionality
3. **Data Validation**: Add input validation using Flask-WTF
4. **File Uploads**: Learn file handling in Flask
5. **Deployment**: Deploy the app to Heroku, PythonAnywhere, or AWS
6. **Blueprints**: Organize code with Flask blueprints
7. **Testing**: Write unit tests for your routes and functions

## Troubleshooting

### Port 5000 already in use
```python
# In app.py, change the port:
app.run(debug=True, host='localhost', port=5001)
```

### Template not found
Ensure the `templates/` folder exists in the same directory as `app.py`

### Static files not loading
Check that the `static/` folder is in the same directory as `app.py`

## Resources

- [Flask Official Documentation](https://flask.palletsprojects.com/)
- [Jinja2 Template Documentation](https://jinja.palletsprojects.com/)
- [Python.org](https://www.python.org/)

## License

This is a practice project for learning Flask. Feel free to modify and use it as a learning resource.

## Author

Created as a Flask learning exercise - November 2024

---

Happy Learning! 🚀
