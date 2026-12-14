# RAG-Based Chatbot

An intelligent document question-answering chatbot built using **Retrieval-Augmented Generation (RAG)**. The application allows users to upload PDF documents and ask questions based on their content. It retrieves relevant information from the documents and generates context-aware answers using a Large Language Model (LLM).

## Features

- **PDF Document Processing:** Extracts text from uploaded PDF files.
- **Text Chunking:** Splits documents into smaller chunks for efficient retrieval.
- **Vector Search:** Uses FAISS for similarity-based document retrieval.
- **Embeddings:** Uses Hugging Face sentence-transformer models to generate vector embeddings.
- **LLM Integration:** Uses Groq API to generate answers based on retrieved context.
- **Source Retrieval:** Provides relevant document sources along with answers.
- **REST API:** Built using FastAPI.
- **RAG Evaluation:** Uses RAGAS to evaluate retrieval and answer quality.

## Tech Stack

| Component | Technology |
|---|---|
| Programming Language | Python |
| Backend Framework | FastAPI |
| LLM Provider | Groq |
| RAG Framework | LangChain |
| Vector Database | FAISS |
| Embeddings | Hugging Face |
| PDF Processing | PyPDF |
| Evaluation | RAGAS |
| Data Handling | Pandas, Datasets |

## Project Structure

```text
Rag_chatBot/
│
├── backend/
│   ├── main.py
│   ├── router.py
│   ├── rag.py
│   ├── indexer.py
│   ├── evaluate.py
│   ├── evaluation_dataset.csv
│   │
│   ├── tools/
│   │   └── rag_tool.py
│   │
│   ├── faiss_index/
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│
└── README.md
```

## How It Works

1. **Document Upload:** The user provides PDF documents.
2. **Text Extraction:** Text is extracted from the uploaded documents.
3. **Chunking:** Extracted text is divided into smaller chunks.
4. **Embedding Generation:** Hugging Face generates embeddings for the text chunks.
5. **Vector Storage:** Embeddings are stored in a FAISS vector index.
6. **Question Processing:** The user submits a question.
7. **Relevant Context Retrieval:** FAISS retrieves the most relevant document chunks.
8. **Answer Generation:** Groq generates an answer using the retrieved context.
9. **Response:** The chatbot returns the answer and its relevant sources.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <github.com/sravanthi-1057/Rag_chatBot>
cd Rag_chatBot
```

### 2. Navigate to Backend

```bash
cd backend
```

### 3. Create a Virtual Environment

```bash
python3.11 -m venv venv
```

### 4. Activate the Environment

For macOS/Linux:

```bash
source venv/bin/activate
```

### 5. Install Dependencies

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### 6. Configure Environment Variables

Create a `.env` file inside the backend directory:

```env
GROQ_API_KEY=your_groq_api_key
```

Replace the placeholder with your actual Groq API key.

**Important:** Never upload your `.env` file or API keys to GitHub.

### 7. Run the Application

From the backend directory:

```bash
uvicorn main:app --reload --port 8000
```

The API will be available at:

```text
http://127.0.0.1:8000
```

FastAPI Swagger documentation:

```text
http://127.0.0.1:8000/docs
```

## RAG Evaluation

The project includes a RAGAS evaluation script to assess the quality of retrieval and generated answers.

The evaluation dataset is stored in:

```text
backend/evaluation_dataset.csv
```

It contains questions and their expected ground-truth answers.

Run the evaluation using:

```bash
python evaluate.py
```

The evaluation focuses on:

- **Faithfulness:** Measures whether the generated answer is supported by the retrieved context.
- **Answer Relevancy:** Measures how relevant the answer is to the question.
- **Context Precision:** Evaluates the relevance of retrieved context.
- **Context Recall:** Evaluates whether the retrieved context contains the information needed to answer the question.

## Future Improvements

- Support for multiple document formats such as DOCX and TXT.
- Conversation history and memory.
- Improved retrieval using hybrid search.
- User authentication.
- Deployment to a cloud platform.
- Improved RAG evaluation and performance monitoring.


⭐ If you find this project useful, consider giving the repository a star!
