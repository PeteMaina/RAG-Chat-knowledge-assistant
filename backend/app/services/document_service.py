import os
from typing import List
from langchain.document_loaders import PyPDFLoader, TextLoader, Docx2txtLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.embeddings import SentenceTransformerEmbeddings
from langchain.vectorstores import Chroma
from sqlalchemy.orm import Session

from app.models import DocumentChunk

class DocumentService:
    def __init__(self):
        self.embeddings = SentenceTransformerEmbeddings(model_name="all-MiniLM-L6-v2")
        self.vector_store = Chroma(embedding_function=self.embeddings, persist_directory="./chroma_db")
        self.text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)

    def load_document(self, file_path: str):
        if file_path.endswith('.pdf'):
            loader = PyPDFLoader(file_path)
        elif file_path.endswith('.txt'):
            loader = TextLoader(file_path)
        elif file_path.endswith('.docx'):
            loader = Docx2txtLoader(file_path)
        else:
            raise ValueError("Unsupported file type")
        
        documents = loader.load()
        return documents

    def chunk_document(self, documents):
        chunks = self.text_splitter.split_documents(documents)
        return chunks

    def generate_embeddings(self, chunks):
        texts = [chunk.page_content for chunk in chunks]
        embeddings = self.embeddings.embed_documents(texts)
        return embeddings

    def store_chunks(self, chunks, embeddings, document_id: int, db: Session):
        for chunk, embedding in zip(chunks, embeddings):
            # Serialize embedding to bytes
            embedding_bytes = str(embedding).encode('utf-8')
            
            db_chunk = DocumentChunk(
                document_id=document_id,
                text=chunk.page_content,
                vector=embedding_bytes
            )
            db.add(db_chunk)
        db.commit()

    def ingest_document(self, file_path: str, user_id: int, db: Session):
        documents = self.load_document(file_path)
        chunks = self.chunk_document(documents)
        embeddings = self.generate_embeddings(chunks)
        
        # Create document record (assuming document_id is passed or retrieved)
        # For simplicity, assuming document_id is handled in the router
        # Here, we just store chunks
        # In a real implementation, get document_id from the created document
        pass  # Placeholder, as document creation is in router
