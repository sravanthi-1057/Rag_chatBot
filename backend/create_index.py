import os

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS

PDF_FOLDER = "pdfs"

documents = []

print("Loading PDFs...")

for filename in os.listdir(PDF_FOLDER):

    if filename.endswith(".pdf"):

        filepath = os.path.join(
            PDF_FOLDER,
            filename
        )

        loader = PyPDFLoader(filepath)

        docs = loader.load()

        documents.extend(docs)

print(f"Loaded {len(documents)} pages")

splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)

chunks = splitter.split_documents(documents)

print(f"Created {len(chunks)} chunks")

embeddings = HuggingFaceEmbeddings(
    model_name="BAAI/bge-small-en-v1.5"
)

vector_db = FAISS.from_documents(
    chunks,
    embeddings
)

vector_db.save_local("faiss_index")

print("Index created successfully!")