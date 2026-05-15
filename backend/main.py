from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# povolení frontendu
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Sharpix backend běží"
    }

@app.get("/analyze")
def analyze_match():
    return [
        {
            "match": "Jannik Sinner vs Cerundolo",
            "safe_score": 89,
            "edge": "+12%",
            "surface": "Clay",
            "tournament": "ATP Řím",
            "tag": "ULTRA SAFE"
        },
        {
            "match": "Jakub Menšík vs Popyrin",
            "safe_score": 82,
            "edge": "+9%",
            "surface": "Clay",
            "tournament": "ATP Hamburg",
            "tag": "SAFE"
        },
        {
            "match": "Carlos Alcaraz vs Ruud",
            "safe_score": 78,
            "edge": "+14%",
            "surface": "Clay",
            "tournament": "ATP Ženeva",
            "tag": "VALUE"
        }
    ]