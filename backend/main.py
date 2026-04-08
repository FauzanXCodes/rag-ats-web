from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from parser import extract_text
from rag import chunk_text, create_embeddings, similarity_search
from scorer import score_resume

# Load environment variables from .env file
load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# warm-up flag
ready = False

@app.on_event("startup")
def startup_event():
    global ready
    # warm load embedding model
    create_embeddings(["warmup"])
    ready = True


@app.get("/")
def home():
    return {"message": "Resume RAG API running"}


@app.get("/health")
def health():
    return {"ready": ready}


@app.post("/analyze")
async def analyze(
    resume: UploadFile = File(...),
    jd: UploadFile = File(...),
    role: str = Form(...)
):

    resume_text = extract_text(resume)
    jd_text = extract_text(jd)

    chunks = chunk_text(resume_text)

    chunk_embeddings = create_embeddings(chunks)
    jd_embedding = create_embeddings([jd_text])[0]

    best_matches = similarity_search(jd_embedding, chunk_embeddings)

    selected_chunks = [chunks[i] for i in best_matches]

    result = score_resume(selected_chunks, jd_text, role)

    return result