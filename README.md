# 📧 Emails AI — Classificação e Respostas Automáticas

Aplicação para **classificação de e-mails** e **sugestão de respostas automáticas** usando **FastAPI**, **spaCy** e **Google Gemini**.  
O sistema recebe textos ou PDFs, processa-os com **NLP** e fornece:

- Categoria: **Produtivo** ou **Improdutivo**
- Grau de confiança
- Resposta automática sugerida

---

## 🚀 Tecnologias Utilizadas

### **Backend**

- [FastAPI](https://fastapi.tiangolo.com/)
- [Uvicorn](https://www.uvicorn.org/)
- [spaCy](https://spacy.io/)
- [Google Generative AI (Gemini)](https://ai.google/)
- [PyPDF](https://pypdf.readthedocs.io/)

### **Frontend**

- [Next.js](https://nextjs.org/) + [Vercel](https://vercel.com/)

### **Infra**

- **Backend**: [Render](https://render.com/)
- **Frontend**: [Vercel](https://vercel.com/)
- **Docker** para empacotamento

## ⚙️ Configurações

Crie um arquivo `.env` no backend com sua chave do Gemini:

```bash
GEMINI_API_KEY=sua_chave_aqui
```

No frontend, configure a URL do backend no `.env.local`:

```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

### **2. Setup do frontend**

Para rodar localmente, crie dentro do diretório frontend um arquivo `.env.local` e insira a url da porta do backend:

```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

No backend, ajuste o middleware CORS para permitir apenas o frontend:

```python
allow_origins=["https://seu-frontend.vercel.app/"],
```

## Rodando o Projeto localmente

#### 1. 🐳 Certifique-se de ter o Docker e Docker Compose instalados.

#### 2. Na raiz do projeto, execute:

```bash
docker compose up --build
```

#### 3. Para rodar o frontend local

```bash
cd frontend
npm install
npm run dev
```

#### 4. Acesse a aplicação em:

https://localhost:3000

Envie textos ou arquivos .txt / .pdf para avaliação.
O backend retorna categoria, confiança e resposta sugerida.
