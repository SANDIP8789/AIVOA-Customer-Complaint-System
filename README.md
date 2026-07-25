# AIVOA AI Complaint Management System

An AI-powered Complaint Management System built for the AIVOA Full Stack Developer Assessment.

## Features

- Create, Read, Update and Delete (CRUD) complaints
- Search complaints
- Complaint Dashboard
- AI-powered Complaint Analysis
- Automatic Summary Generation
- Severity Detection
- Root Cause Analysis
- CAPA (Corrective and Preventive Actions) Suggestions
- Responsive UI

## Tech Stack

### Frontend
- React.js
- Redux Toolkit
- Axios
- CSS

### Backend
- FastAPI
- SQLAlchemy
- MySQL
- LangGraph
- Groq LLM

## Project Structure

```
AIVOA-Customer-Complaint-System
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── app
│   ├── main.py
│   ├── requirements.txt
│   └── .env (not included)
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/SANDIP8789/AIVOA-Customer-Complaint-System.git
```

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

## Environment Variables

Create a `.env` file inside the `backend` folder.

```env
GROQ_API_KEY=your_groq_api_key
DATABASE_URL=your_database_url
```

> Do not commit the `.env` file to GitHub.

## API Endpoint

### Analyze Complaint

```
POST /ai/analyze
```

Example Response

```json
{
  "summary": "...",
  "severity": "High",
  "root_cause": "...",
  "capa": [
    "...",
    "..."
  ]
}
```

## Screenshots

Add screenshots of:

- Dashboard
- Complaint Form
- AI Analysis Result

## Author

**Sandip Mondal**

- B.Tech AIML (2026)
- Asansol Engineering College

GitHub:
https://github.com/SANDIP8789