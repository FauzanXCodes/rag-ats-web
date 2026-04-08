from pypdf import PdfReader
import docx
import io

def parse_pdf(file):
    pdf = PdfReader(file)
    text = ""

    for page in pdf.pages:
        text += page.extract_text()

    return text


def parse_docx(file):
    doc = docx.Document(file)
    text = ""

    for para in doc.paragraphs:
        text += para.text + "\n"

    return text


def extract_text(upload_file):
    filename = upload_file.filename.lower()

    file_bytes = upload_file.file.read()
    file_stream = io.BytesIO(file_bytes)

    if filename.endswith(".pdf"):
        return parse_pdf(file_stream)

    elif filename.endswith(".docx"):
        return parse_docx(file_stream)

    else:
        return file_bytes.decode("utf-8")