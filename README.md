# RAG chat Knowledge Assistant

A complete Retrieval-Augmented Generation (RAG) knowledge assistant system built with FastAPI backend, React frontend, and PostgreSQL database.

## Features

- **Document Ingestion**: Upload PDF, TXT, and DOCX files
- **Vector Search**: Local Chroma vector store with sentence-transformers embeddings
- **RAG Pipeline**: Query documents with natural language and get grounded answers
- **Authentication**: JWT-based user authentication
- **Modern UI**: Responsive React app with Material-UI stylings
- **Docker Deployment**: Easy deployment with docker-compose

## Architecture

### Backend (FastAPI)
- User authentication with JWT
- Document upload and processing
- RAG pipeline with local LLM inference
- PostgreSQL database with SQLAlchemy ORM

### Frontend (React + MUI)
- Landing page, login/signup, dashboard
- Document upload interface
- Question answering UI
- Responsive design

### Database
- PostgreSQL with Alembic migrations / Sql
- Models: User, Document, DocumentChunk, AuditLog

## Quick Start

1. Clone the repository
2. Run with Docker: `docker-compose up --build` (Ensure you have Docker installed and running for local dev)
3. Access frontend at http://localhost:3000
4. Access API docs at http://localhost:8000/docs

## Local Development

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## Security Considerations

- JWT tokens stored securely in localStorage
- Password hashing with bcrypt
- CORS configured for frontend origin
- Input validation with Pydantic
- File upload restrictions

## Deployment

Use the provided docker-compose.yml for production deployment.


