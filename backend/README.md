# Resume RAG ATS

An AI-powered **Applicant Tracking System (ATS)** that uses **Retrieval-Augmented Generation (RAG)** to analyze resumes against job descriptions. Built with FastAPI, Sentence Transformers, and OpenRouter's LLMs.

## Features

- **Multi-format Resume Parsing**: Supports PDF, DOCX, and TXT files
- **Semantic Chunking**: Intelligent text chunking with overlap for better context retention
- **Embedding-based Retrieval**: Uses `all-MiniLM-L6-v2` for semantic similarity search
- **AI-Powered Scoring**: Leverages Qwen 2.5 7B via OpenRouter for detailed ATS analysis
- **RESTful API**: FastAPI backend with CORS support
- **Model Warm-up**: Preloads embedding model on startup for faster inference

## Tech Stack

- **Backend**: FastAPI (Python)
- **Embeddings**: Sentence Transformers (`all-MiniLM-L6-v6`)
- **LLM**: Qwen 2.5 7B Instruct (via OpenRouter)
- **Document Parsing**: PyPDF2, python-docx
- **Vector Operations**: NumPy

## Project Structure

```
backend/
├── main.py        # FastAPI app, routes, and orchestration
├── parser.py      # Resume/JD file parsing (PDF, DOCX, TXT)
├── rag.py         # Text chunking, embedding, and similarity search
├── scorer.py      # LLM-based resume scoring and analysis
└── requirements.txt
```

## Setup

### Prerequisites

- Python 3.10+
- pip

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/FauzanXCodes/rag-ats-web.git
   cd rag-ats-web/backend
   ```

2. **Create a virtual environment**
   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # Linux/Mac
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure API Key**

   Update the `api_key` in `scorer.py` with your OpenRouter API key:
   ```python
   client = OpenAI(
       api_key="your-openrouter-api-key",
       base_url="https://openrouter.ai/api/v1"
   )
   ```

5. **Run the server**
   ```bash
   uvicorn main:app --reload
   ```

   The API will be available at `http://localhost:8000`

## API Endpoints

### `GET /`
Check if the API is running.
```json
{ "message": "Resume RAG API running" }
```

### `GET /health`
Check if the model is warmed up and ready.
```json
{ "ready": true }
```

### `POST /analyze`
Analyze a resume against a job description.

**Request**: `multipart/form-data`
- `resume`: Resume file (PDF/DOCX/TXT)
- `jd`: Job description file (PDF/DOCX/TXT)
- `role`: Target role title (string)

**Response**:
```json
{
  "match_score": 85,
  "matching_skills": ["Python", "FastAPI", "Machine Learning"],
  "missing_skills": ["Docker", "AWS"],
  "suggestions": ["Add experience with cloud platforms", "Include containerization projects"]
}
```

## How It Works

1. **Parse**: Extracts text from uploaded resume and job description files
2. **Chunk**: Splits resume text into overlapping chunks (500 chars, 100 overlap)
3. **Embed**: Converts chunks and JD into dense embeddings using Sentence Transformers
4. **Retrieve**: Finds top-5 most relevant resume chunks via dot product similarity
5. **Score**: Sends selected chunks + JD to LLM for structured ATS analysis

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `OPENROUTER_API_KEY` | OpenRouter API key (set in `scorer.py`) | - |
| `EMBEDDING_MODEL` | Sentence Transformer model | `all-MiniLM-L6-v2` |
| `LLM_MODEL` | LLM model for scoring | `qwen/qwen-2.5-7b-instruct` |

## Development

### Adding New File Formats

Update `parser.py` and extend the `extract_text()` function:
```python
elif filename.endswith(".txt"):
    return file_bytes.decode("utf-8")
```

### Customizing Chunk Size

Modify `chunk_size` and `overlap` parameters in `rag.py`:
```python
def chunk_text(text, chunk_size=500, overlap=100):
```

## License

MIT License

## Author

**Fauzan** - [FauzanXCodes](https://github.com/FauzanXCodes)
