from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import io

from analysis import analyze_transactions

app = FastAPI()

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Backend Running Successfully"}


@app.post("/upload")
async def upload_csv(file: UploadFile = File(...)):

    # Read uploaded CSV
    contents = await file.read()

    df = pd.read_csv(io.BytesIO(contents))

    # Run AI analysis
    result = analyze_transactions(df)

    # Return JSON
    return result