import os
from dotenv import load_dotenv
import io
import json
import re
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from typing import Optional
from pypdf import PdfReader
import google.generativeai as genai
import spacy

load_dotenv() 

# Config Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
MODEL = "gemini-1.5-flash"

app = FastAPI(
    title="Emails AI",
    description="API para classificação e sugestão de respostas automáticas para e-mails",
    version="1.0.0"
)

# CORS (lembre de ajustar para produção posteriormente)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Carregar modelo spaCy para português
nlp = spacy.load("pt_core_news_sm")

def extract_text_from_pdf(file: bytes) -> str:
    try:
        reader = PdfReader(io.BytesIO(file))
        text = ""
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
        return text.strip()
    except Exception as e:
        print(f"Erro ao extrair texto do PDF: {str(e)}")
        return ""

def preprocess(text: str) -> str:
    text = re.sub(r'\s+', ' ', text).strip()
    doc = nlp(text.lower())
    # Usar as stop words do spaCy em vez da lista manual
    tokens = [token.lemma_ for token in doc if not token.is_stop and token.is_alpha]
    return " ".join(tokens)

def heuristic_classify(clean_text: str):
    produtivo_keywords = ["status","protocolo","erro","anexo","prazo","suporte","fatura"]
    matches = [k for k in produtivo_keywords if k in clean_text]
    category = "Produtivo" if matches else "Improdutivo"
    confidence = min(0.9, 0.5 + 0.1 * len(matches)) if matches else 0.55
    return category, confidence, matches

@app.post("/api/classify")
async def classify_email(
    text: Optional[str] = Form(None),
    file: Optional[UploadFile] = File(None)
):
    try:
        if not text and not file:
            return {"error": "Nenhum texto ou arquivo enviado"}

        if file:
            content = await file.read()
            if file.filename.lower().endswith(".pdf"):
                text = extract_text_from_pdf(content)
                if not text:
                    return {"error": "Não foi possível extrair texto do PDF."}
            else:
                text = content.decode("utf-8", errors="ignore")

        clean_text = preprocess(text)

        # Prompt mais específico e direto
        prompt = f"""
Você é um assistente para triagem de e-mails corporativos.
Responda APENAS com JSON válido, sem nenhum texto adicional.

Analise este e-mail e retorne um objeto JSON com:
- "category": "Produtivo" ou "Improdutivo"
- "confidence": número entre 0 e 1
- "signals": lista de palavras-chave que influenciaram a decisão
- "suggested_reply": resposta sugerida apropriada

Texto do e-mail: {text}
"""

        model = genai.GenerativeModel(MODEL)
        response = model.generate_content(prompt)
        
        # Extrair JSON da resposta usando regex
        json_match = re.search(r'\{.*\}', response.text, re.DOTALL)
        if json_match:
            raw = json_match.group()
            try:
                data = json.loads(raw)
            except json.JSONDecodeError:
                # Fallback para heurística se o JSON for inválido
                category, confidence, signals = heuristic_classify(clean_text)
                data = {
                    "category": category,
                    "confidence": confidence,
                    "signals": signals or ["fallback"],
                    "suggested_reply": (
                        "Obrigado pelo contato. Por favor, informe número da requisição para seguirmos."
                        if category == "Produtivo"
                        else "Agradecemos sua mensagem! Estamos à disposição."
                    ),
                }
        else:
            # Fallback se não encontrar JSON na resposta
            category, confidence, signals = heuristic_classify(clean_text)
            data = {
                "category": category,
                "confidence": confidence,
                "signals": signals or ["fallback"],
                "suggested_reply": (
                    "Obrigado pelo contato. Por favor, informe número da requisição para seguirmos."
                    if category == "Produtivo"
                    else "Agradecemos sua mensagem! Estamos à disposição."
                ),
            }

        return {
            "text": text,
            "category": data["category"],
            "confidence": data["confidence"],
            "signals": data.get("signals", []),
            "suggested_reply": data["suggested_reply"]
        }

    except Exception as e:
        return {"error": str(e)}
    
frontend_path = os.path.join(os.path.dirname(__file__), "../frontend/out")
app.mount("/", StaticFiles(directory=frontend_path, html=True), name="frontend")