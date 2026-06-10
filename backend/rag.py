import os
from dotenv import load_dotenv
from groq import Groq

from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

embeddings = HuggingFaceEmbeddings(
    model_name="BAAI/bge-small-en-v1.5"
)

vector_db = FAISS.load_local(
    "faiss_index",
    embeddings,
    allow_dangerous_deserialization=True
)

def ask_question(question: str):

    results = vector_db.similarity_search_with_score(
    question,
    k=15
    )

    docs = []

    for doc, score in results:

        print("\n====================")
        print("QUESTION:", question)
        print("SCORE:", score)
        print(doc.page_content[:1000])
        print("====================")

    docs.append(doc)

    context = ""


    sources = []

# Most relevant document only
    best_doc = docs[0]

    source = os.path.basename(
        best_doc.metadata.get("source", "Unknown")
    )

    page = best_doc.metadata.get("page", 0) + 1

    sources.append({
        "file": source,
        "page": page,
        "preview": best_doc.page_content[:200]
    })

    for doc in docs:
        context += doc.page_content + "\n\n"

    prompt = f"""
You are a RAG assistant.

Answer ONLY using the supplied context.

The context may contain tables extracted from PDFs.

Carefully analyze the context before answering.

If the answer exists in the context,
provide a concise answer.

If the answer does not exist in the context,
reply exactly:

I could not find that information.

Context:
{context}

Question:
{question}
"""
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        temperature=0,
        messages=[
            {
                "role":"user",
                "content":prompt
            }
        ]
    )

    answer = response.choices[0].message.content

    return {
        "answer": answer,
        "sources": sources
    }