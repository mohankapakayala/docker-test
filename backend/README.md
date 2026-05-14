# Django Backend

A Django REST Framework backend for the full-stack application.

## Setup

### 1. Activate Virtual Environment
```bash
source venv/bin/activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Environment Variables
Create a `.env` file by copying `.env.example`:
```bash
cp .env.example .env
```

### 4. Run Migrations
```bash
python manage.py migrate
```

### 5. Create Superuser (Optional)
```bash
python manage.py createsuperuser
```

### 6. Start Development Server
```bash
python manage.py runserver
```

The server will be available at `http://localhost:8000`

## Project Structure

- `config/` - Project settings and configuration
- `api/` - Main API application
- `manage.py` - Django management script
- `requirements.txt` - Python dependencies

## API Documentation

API endpoints will be available at `http://localhost:8000/api/`
