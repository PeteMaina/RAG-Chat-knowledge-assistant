from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User
from app.schemas import QueryRequest, QueryResponse
from app.routers.auth import get_current_user
from app.rag_pipeline import RAGPipeline

router = APIRouter()

rag_pipeline = RAGPipeline()

@router.post("/query", response_model=QueryResponse)
def query_rag(
    request: QueryRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = rag_pipeline.query(request.query)
    return result
