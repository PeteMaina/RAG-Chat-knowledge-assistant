from typing import List
from langchain.embeddings import SentenceTransformerEmbeddings
from langchain.vectorstores import Chroma
from langchain.llms import HuggingFacePipeline
from langchain.chains import RetrievalQA
from langchain.prompts import PromptTemplate
from transformers import pipeline

class RAGPipeline:
    def __init__(self):
        self.embeddings = SentenceTransformerEmbeddings(model_name="all-MiniLM-L6-v2")
        self.vector_store = Chroma(embedding_function=self.embeddings, persist_directory="./chroma_db")
        
        # Use a local LLM pipeline (mocked for simplicity)
        self.llm = HuggingFacePipeline(pipeline=pipeline("text-generation", model="gpt2", max_length=100))
        
        self.qa_chain = RetrievalQA.from_chain_type(
            llm=self.llm,
            chain_type="stuff",
            retriever=self.vector_store.as_retriever(),
            return_source_documents=True
        )
        
        # Custom prompt template
        self.prompt_template = PromptTemplate(
            input_variables=["context", "question"],
            template="""
            Use the following context to answer the question. If you don't know the answer, say you don't know.

            Context: {context}

            Question: {question}

            Answer:
            """
        )

    def query(self, question: str) -> dict:
        try:
            # Retrieve relevant documents
            docs = self.vector_store.similarity_search(question, k=3)
            context = "\n".join([doc.page_content for doc in docs])

            # Generate answer using LLM
            prompt = self.prompt_template.format(context=context, question=question)
            answer = self.llm(prompt)

            return {
                "answer": str(answer[0]['generated_text']) if isinstance(answer, list) else str(answer),
                "context": [doc.page_content for doc in docs]
            }
        except Exception as e:
            return {
                "answer": "I'm sorry, I encountered an error while processing your question. Please try again.",
                "context": []
            }
