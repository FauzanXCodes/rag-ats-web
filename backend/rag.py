from sentence_transformers import SentenceTransformer
import numpy as np

model = SentenceTransformer("all-MiniLM-L6-v2")


def chunk_text(text, chunk_size=500, overlap=100):
    chunks = []

    start = 0
    text_length = len(text)

    while start < text_length:
        end = start + chunk_size
        chunk = text[start:end]
        chunks.append(chunk)

        start += chunk_size - overlap

    return chunks


def create_embeddings(texts):
    embeddings = model.encode(texts)
    return np.array(embeddings)


def similarity_search(query_embedding, embeddings):

    # ensure shapes
    query_embedding = np.array(query_embedding)

    scores = np.dot(embeddings, query_embedding)

    best_indices = np.argsort(scores)[-5:]

    return best_indices