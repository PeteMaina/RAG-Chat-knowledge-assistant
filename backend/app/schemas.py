from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# User schemas
class UserBase(BaseModel):
    email: EmailStr

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Document schemas
class DocumentBase(BaseModel):
    filename: str

class DocumentCreate(DocumentBase):
    pass

class Document(DocumentBase):
    id: int
    owner_id: int
    upload_date: datetime

    class Config:
        from_attributes = True

# DocumentChunk schemas
class DocumentChunkBase(BaseModel):
    text: str
    vector: bytes

class DocumentChunkCreate(DocumentChunkBase):
    document_id: int

class DocumentChunk(DocumentChunkBase):
    id: int
    document_id: int

    class Config:
        from_attributes = True

# AuditLog schemas
class AuditLogBase(BaseModel):
    action: str

class AuditLogCreate(AuditLogBase):
    user_id: int

class AuditLog(AuditLogBase):
    id: int
    user_id: int
    timestamp: datetime

    class Config:
        from_attributes = True

# Auth schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# RAG schemas
class QueryRequest(BaseModel):
    query: str

class QueryResponse(BaseModel):
    answer: str
    context: List[str]
