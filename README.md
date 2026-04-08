# Resume ATS Analyzer

An AI-powered **Applicant Tracking System (ATS)** that uses **Retrieval-Augmented Generation (RAG)** to analyze resumes against job descriptions. Built with FastAPI, Sentence Transformers, and OpenRouter's LLMs, featuring a modern and responsive web interface.

![Tech Stack](https://img.shields.io/badge/tech-FastAPI%20%7C%20Python%20%7C%20HTML%2FCSS%20%7C%20JavaScript-blue)
![AI Models](https://img.shields.io/badge/ai-Sentence%20Transformers%20%7C%20Qwen%202.5-green)
![License](https://img.shields.io/badge/license-MIT-yellow)

## ✨ Features

- **Multi-format Resume Parsing**: Supports PDF, DOCX, and TXT files
- **Semantic Chunking**: Intelligent text chunking with overlap for better context retention
- **Embedding-based Retrieval**: Uses `all-MiniLM-L6-v2` for semantic similarity search
- **AI-Powered Scoring**: Leverages Qwen 2.5 7B via OpenRouter for detailed ATS analysis
- **Modern UI**: Clean, responsive frontend with animated results and visual score indicators
- **RESTful API**: FastAPI backend with CORS support
- **Model Warm-up**: Preloads embedding model on startup for faster inference

## 🎯 How It Works

1. **Upload**: Upload your resume and job description files through the web interface
2. **Parse**: Extracts text from uploaded files (PDF, DOCX, TXT)
3. **Chunk**: Splits resume text into overlapping chunks (500 chars, 100 overlap)
4. **Embed**: Converts chunks and JD into dense embeddings using Sentence Transformers
5. **Retrieve**: Finds top-5 most relevant resume chunks via dot product similarity
6. **Score**: Sends selected chunks + JD to LLM for structured ATS analysis
7. **Display**: Shows match score, matching/missing skills, and improvement suggestions

## 🏗️ Tech Stack

### Backend
- **FastAPI**: High-performance Python web framework
- **Sentence Transformers**: Text embeddings (`all-MiniLM-L6-v2`)
- **OpenRouter API**: LLM access (Qwen 2.5 7B Instruct)
- **PyPDF2**: PDF parsing
- **python-docx**: DOCX parsing
- **NumPy**: Vector operations

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables and animations
- **Vanilla JavaScript**: No framework dependencies, lightweight

## 📁 Project Structure

```
resume-rag-ai/
├── backend/
│   ├── main.py           # FastAPI app, routes, and orchestration
│   ├── parser.py         # Resume/JD file parsing (PDF, DOCX, TXT)
│   ├── rag.py            # Text chunking, embedding, and similarity search
│   ├── scorer.py         # LLM-based resume scoring and analysis
│   ├── requirements.txt  # Python dependencies
│   └── README.md         # Backend-specific documentation
│
├── frontend/
│   ├── index.html        # Main HTML structure
│   ├── style.css         # Complete styling and animations
│   └── script.js         # Frontend logic and API integration
│
└── README.md             # This file
```

## 🚀 Getting Started

### Prerequisites

- Python 3.10 or higher
- pip (Python package manager)
- OpenRouter API key (get one at [openrouter.ai](https://openrouter.ai/))
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/FauzanXCodes/rag-ats-web.git
   cd rag-ats-web
   ```

2. **Set up the backend**
   ```bash
   cd backend
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # Linux/Mac
   source venv/bin/activate
   
   pip install -r requirements.txt
   ```

3. **Configure API Key**

   Open `backend/scorer.py` and update the `api_key` with your OpenRouter API key:
   ```python
   client = OpenAI(
       api_key="your-openrouter-api-key",
       base_url="https://openrouter.ai/api/v1"
   )
   ```

4. **Start the backend server**
   ```bash
   uvicorn main:app --reload
   ```
   
   The API will be available at `http://localhost:8000`

5. **Open the frontend**
   
   Simply open `frontend/index.html` in your web browser, or serve it with any static file server:
   ```bash
   # From the project root
   python -m http.server 3000
   ```
   
   Then visit `http://localhost:3000/frontend/index.html`

## 📡 API Endpoints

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

## 🎨 Frontend Features

- **Drag-and-drop file uploads**: Click file boxes to select documents
- **Real-time file previews**: See selected file names instantly
- **Animated score display**: Circular progress ring with color-coded scores
  - 🟢 **Green** (70-100): Strong match
  - 🟡 **Yellow** (40-69): Moderate match
  - 🔴 **Red** (0-39): Weak match
- **Skill tags**: Visual display of matching and missing skills
- **Responsive design**: Works on desktop, tablet, and mobile
- **Auto-retry**: Automatically retries if server is still starting

## 🔧 Configuration

### Backend Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `OPENROUTER_API_KEY` | OpenRouter API key (set in `scorer.py`) | - |
| `EMBEDDING_MODEL` | Sentence Transformer model | `all-MiniLM-L6-v2` |
| `LLM_MODEL` | LLM model for scoring | `qwen/qwen-2.5-7b-instruct` |

### Customization

**Change chunk size**: Modify `chunk_size` and `overlap` in `backend/rag.py`:
```python
def chunk_text(text, chunk_size=500, overlap=100):
```

**Change LLM model**: Update the `model` parameter in `backend/scorer.py`:
```python
model="your-preferred-model"
```

**Change embedding model**: Update the model in `backend/rag.py`:
```python
model = SentenceTransformer("your-preferred-model")
```

## 🧪 Development

### Adding New File Formats

Update `backend/parser.py` and extend the `extract_text()` function:
```python
elif filename.endswith(".txt"):
    return file_bytes.decode("utf-8")
```

### API Documentation

FastAPI provides auto-generated API docs at:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## ⚠️ Security Notes

- **API Key**: Never commit your OpenRouter API key to version control
- **Production**: Use environment variables or `.env` files for sensitive configuration
- **CORS**: The current setup allows all origins (`*`). Restrict this in production

## 🐛 Troubleshooting

**Server won't start?**
- Ensure Python 3.10+ is installed
- Activate the virtual environment
- Run `pip install -r requirements.txt`

**API key errors?**
- Verify your OpenRouter API key is correct
- Check your API balance at [openrouter.ai](https://openrouter.ai/)

**Frontend can't connect?**
- Ensure backend is running at `http://localhost:8000`
- Check browser console for errors
- Verify CORS is enabled (it is by default)

## 📄 License

MIT License - feel free to use and modify

## 👨‍💻 Author

**Fauzan** - [FauzanXCodes](https://github.com/FauzanXCodes)

## 🙏 Acknowledgments

- [Sentence Transformers](https://www.sbert.net/) for text embeddings
- [OpenRouter](https://openrouter.ai/) for LLM API access
- [FastAPI](https://fastapi.tiangolo.com/) for the amazing web framework
- [Qwen](https://qwenlm.github.io/) for the powerful open-source LLM

---

⭐ Star this repo if you found it helpful!
