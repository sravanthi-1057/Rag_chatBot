import os

from indexer import rebuild_index
from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
from pathlib import Path
import shutil
from fastapi.middleware.cors import CORSMiddleware
from router import Router


app = FastAPI(
    title="DocuMind API"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

PDF_DIR = Path("pdfs")
router = Router()
PDF_DIR.mkdir(exist_ok=True)

class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {"status": "running"}


@app.get("/documents")
def get_documents():

    files = []

    for file in os.listdir("pdfs"):

        if file.endswith(".pdf"):
            files.append(file)

    return {
        "documents": files
    }

@app.post("/chat")
def chat(data: ChatRequest):

    return router.route(
        data.message
    )


@app.post("/upload")
async def upload_pdf(
    file: UploadFile = File(...)
):
    if not file.filename.endswith(".pdf"):
        return {
            "success": False,
            "message": "Only PDF files are allowed"
        }

    file_path = PDF_DIR / file.filename

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )
    rebuild_index()

    return {
        "success": True,
        "filename": file.filename,
        "message": "PDF uploaded successfully"
    }
@app.delete("/documents/{filename}")
def delete_document(filename: str):

    filepath = os.path.join(
        "pdfs",
        filename
    )

    if os.path.exists(filepath):
        os.remove(filepath)

    from indexer import rebuild_index

    rebuild_index()

    return {
        "message": "Deleted"
    }