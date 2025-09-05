# =========================
# Build Frontend
# =========================
FROM node:20 AS frontend-build
WORKDIR /app/frontend

# Instala dependências do frontend
COPY frontend/package*.json ./
RUN npm install

# Copia todo o frontend e builda
COPY frontend/ ./
RUN npm run build
RUN npm run export  # gera a pasta 'out'

# =========================
# Backend + Serve Frontend
# =========================
FROM python:3.12-slim
WORKDIR /app

# Instala ferramentas de build necessárias para spaCy, thinc e outras libs
RUN apt-get update && apt-get install -y \
    build-essential \
    gcc \
    g++ \
    libffi-dev \
    libssl-dev \
    python3-dev \
    curl \
 && rm -rf /var/lib/apt/lists/*

# Copia backend e instala dependências
COPY backend/ ./backend
RUN pip install --no-cache-dir -r backend/requirements.txt

# Copia frontend build
COPY --from=frontend-build /app/frontend/out ./frontend/out

# Exponha porta
EXPOSE 8000

# Comando para rodar FastAPI
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
