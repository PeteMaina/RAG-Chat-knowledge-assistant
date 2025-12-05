from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from typing import List
import os
import shutil

from app.database import get_db
from app.models import User, Document
from app.schemas import Document as DocumentSchema
from app.services import DocumentService
from app.routers.auth import get_current_user

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload", response_model=DocumentSchema)
def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not file.filename.endswith(('.pdf', '.txt', '.docx')):
        raise HTTPException(status_code=400, detail="Unsupported file type")
    
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Create document record first
    db_document = Document(owner_id=current_user.id, filename=file.filename)
    db.add(db_document)
    db.commit()
    db.refresh(db_document)

    # Ingest document into vector store
    document_service = DocumentService()
    document_service.ingest_document(file_path, db_document.id, db)
    
    return db_document

@router.get("/", response_model=List[DocumentSchema])
def get_documents(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    documents = db.query(Document).filter(Document.owner_id == current_user.id).all()
    return documents
