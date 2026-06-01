import os
import time
import streamlit as st
from dotenv import load_dotenv
from groq import Groq

from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS

# =====================================================
# CONFIG
# =====================================================

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

client = Groq(api_key=GROQ_API_KEY)

st.set_page_config(
    page_title="DocuMind AI",
    page_icon="🤖",
    layout="wide"
)

# =====================================================
# CSS
# =====================================================

st.markdown("""
<style>

.stApp{
    background:#06141B;
}

/* Sidebar */

[data-testid="stSidebar"]{
    background:#11212D;
    border-right:1px solid rgba(255,255,255,0.05);
}

/* Header */

.hero{
    text-align:center;
    padding:25px;
    margin-bottom:20px;
}

.hero h1{
    color:white;
    font-size:52px;
    margin-bottom:5px;
}

.hero p{
    color:#9BA8AB;
    font-size:18px;
}

/* Cards */

.card{
    background:rgba(255,255,255,0.04);
    backdrop-filter:blur(12px);
    border:1px solid rgba(255,255,255,0.05);
    border-radius:20px;
    padding:20px;
}

/* Welcome */

.welcome-card{
    background:linear-gradient(
    135deg,
    rgba(0,212,170,0.15),
    rgba(74,92,106,0.15)
    );

    border-radius:24px;
    padding:30px;
    margin-bottom:20px;
}

/* Source card */

.source-card{
    background:#11212D;
    border-radius:15px;
    padding:12px;
    margin-bottom:10px;
    border-left:4px solid #00D4AA;
}

/* Buttons */

.stButton button{
    background:#00D4AA;
    color:black;
    border:none;
    border-radius:10px;
    font-weight:bold;
}

/* Text */

h1,h2,h3,h4,h5,h6{
    color:white !important;
}

p,li{
    color:#CCD0CF;
}

</style>
""", unsafe_allow_html=True)

# =====================================================
# LOAD VECTOR DB
# =====================================================

@st.cache_resource
def load_db():

    embeddings = HuggingFaceEmbeddings(
        model_name="BAAI/bge-small-en-v1.5"
    )

    db = FAISS.load_local(
        "faiss_index",
        embeddings,
        allow_dangerous_deserialization=True
    )

    return db

vector_db = load_db()

# =====================================================
# SIDEBAR
# =====================================================

with st.sidebar:

    st.title("📚 Documents")

    st.caption("Indexed PDF Files")

    st.divider()

    pdf_folder = "pdfs"

    if os.path.exists(pdf_folder):

        for pdf in os.listdir(pdf_folder):

            st.markdown(f"📄 {pdf}")

    st.divider()

    st.success("Groq Connected")

# =====================================================
# HEADER
# =====================================================

st.markdown("""
<div class="hero">
    <h1>🤖 DocuMind AI</h1>
    <p>Chat with your PDFs using Groq + RAG</p>
</div>
""", unsafe_allow_html=True)

# =====================================================
# SESSION
# =====================================================

if "messages" not in st.session_state:
    st.session_state.messages = []

if "sources" not in st.session_state:
    st.session_state.sources = []

# =====================================================
# WELCOME SCREEN
# =====================================================

if len(st.session_state.messages) == 0:

    st.markdown("""
    <div class="welcome-card">

    <h2>Welcome 👋</h2>

    Ask questions about:

    • Resume

    • Research Papers

    • Policies

    • Documentation

    • Project Reports

    </div>
    """, unsafe_allow_html=True)

    col1, col2, col3 = st.columns(3)

    with col1:
        st.info("What projects are mentioned?")

    with col2:
        st.info("Summarize the document")

    with col3:
        st.info("List all skills")

# =====================================================
# DISPLAY CHAT
# =====================================================

for msg in st.session_state.messages:

    with st.chat_message(msg["role"]):

        st.markdown(msg["content"])

# =====================================================
# USER INPUT
# =====================================================

question = st.chat_input(
    "Ask anything about your PDFs..."
)

if question:

    st.session_state.messages.append({
        "role":"user",
        "content":question
    })

    with st.chat_message("user"):

        st.markdown(question)

    start_time = time.time()

    docs = vector_db.similarity_search(
        question,
        k=5
    )

    context = ""

    st.session_state.sources = []

    for doc in docs:

        source = os.path.basename(
            doc.metadata.get(
                "source",
                "Unknown"
            )
        )

        page = doc.metadata.get(
            "page",
            "?"
        )

        st.session_state.sources.append({
            "source":source,
            "page":page,
            "text":doc.page_content
        })

        context += doc.page_content + "\n\n"

    prompt = f"""
You are a helpful AI assistant.

Answer ONLY from the supplied context.

If answer is unavailable say:

I could not find that information.

CONTEXT:

{context}

QUESTION:

{question}
"""

    with st.chat_message("assistant"):

        message_placeholder = st.empty()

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

        displayed_text = ""

        for char in answer:

            displayed_text += char

            message_placeholder.markdown(
                displayed_text
            )

            time.sleep(0.005)

    st.session_state.messages.append({
        "role":"assistant",
        "content":answer
    })

    response_time = round(
        time.time() - start_time,
        2
    )

    st.markdown("---")

    col1,col2,col3 = st.columns(3)

    with col1:
        st.metric(
            "Sources",
            len(st.session_state.sources)
        )

    with col2:
        st.metric(
            "Chunks",
            len(st.session_state.sources)
        )

    with col3:
        st.metric(
            "Response Time",
            f"{response_time}s"
        )

    st.markdown("## 📖 Sources")

    for source in st.session_state.sources:

        with st.expander(
            f"📄 {source['source']} | Page {source['page']}"
        ):

            st.write(source["text"])