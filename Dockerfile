FROM python:3.10-slim
WORKDIR /app

RUN apt-get update && apt-get install -y \
    build-essential gcc g++ libffi-dev libssl-dev python3-dev curl \
 && rm -rf /var/lib/apt/lists/*

COPY backend/ ./backend
RUN pip install --no-cache-dir -r backend/requirements.txt
RUN python -m spacy download pt_core_news_sm

EXPOSE 8000
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
