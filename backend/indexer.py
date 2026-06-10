import os

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS


def rebuild_index():

    documents = []

    for filename in os.listdir("pdfs"):

        if filename.endswith(".pdf"):

            loader = PyPDFLoader(
                os.path.join(
                    "pdfs",
                    filename
                )
            )

            documents.extend(
                loader.load()
            )
            for doc in documents[:2]:
                print("\n========== PAGE ==========")
                print(doc.page_content[:2000])
                print("\n==========================")

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200
    )

    chunks = splitter.split_documents(
        documents
    )

    embeddings = HuggingFaceEmbeddings(
        model_name="BAAI/bge-small-en-v1.5"
    )

    vector_db = FAISS.from_documents(
        chunks,
        embeddings
    )

    vector_db.save_local(
        "faiss_index"
    )
    if __name__ == "__main__":
        rebuild_index()