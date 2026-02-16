# MarketMind

MarketMind is a full-stack application with a Django backend and a React frontend.

## Project Structure

- `marketmind_backend`: Django backend API.
- `marketmind_frontend`: React frontend application.

## Getting Started

### Prerequisites

- Python 3.12+
- Node.js 18+

### Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd marketmind_backend
    ```

2.  Create a virtual environment (optional but recommended):
    ```bash
    python3 -m venv venv
    source venv/bin/activate
    ```

3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```

4.  Setup environment variables:
    Copies the example env file.
    ```bash
    cp .env.example .env
    ```
    *Note: The default `.env` is configured for SQLite (`sqlite:///db.sqlite3`) for easy local development. Update `DATABASE_URL` if you wish to use PostgreSQL.*

5.  Run migrations:
    ```bash
    python3 manage.py migrate
    ```

6.  Start the development server:
    ```bash
    python3 manage.py runserver
    ```
    The backend API will be available at `http://localhost:8000`.

### Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd marketmind_frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```
    The frontend application will be running at `http://localhost:5173`.

## Features

- **Authentication**: User registration and login with JWT.
- **Dashboard**: Protected route example.
- **History**: User history page.

## Technologies

- **Backend**: Django, Django REST Framework, SimpleJWT
- **Frontend**: React, Vite, React Router, Axios, TailwindCSS (if applicable)
