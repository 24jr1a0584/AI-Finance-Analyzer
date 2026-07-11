from fastapi import FastAPI, UploadFile, File
import pandas as pd

from finance_ai import analyze_transactions

app = FastAPI(
    title="AI Finance Advisor"
)

@app.get("/")
def home():
    return {"message":"Backend Running"}
@app.post("/upload")
async def upload(file: UploadFile = File(...)):

    df = pd.read_csv(file.file)

    result = analyze_transactions(df)

    return result

@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    df = pd.read_csv(file.file)
    result = analyze_transactions(df)
    return result

    return result