from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="Financial Analysis Service")

class Transaction(BaseModel):
    date: str
    description: str
    amount: float
    category: Optional[str] = None
    type: str  # income | expense

class AnalyzeRequest(BaseModel):
    transactions: List[Transaction]

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.post("/analyze")
async def analyze(req: AnalyzeRequest):
    txns = req.transactions
    income = sum(t.amount for t in txns if t.type == "income")
    expense = sum(t.amount for t in txns if t.type == "expense")
    savings_rate = (income - expense) / income if income else 0.0
    overspend = expense > income * 0.7 if income else False
    advice = []
    if overspend:
        advice.append("High spend vs income. Cut variable categories by 10-15%.")
    if savings_rate < 0.2 and income:
        advice.append("Aim to save 20% in high-income months to buffer low months.")
    return {
        "income": income,
        "expense": expense,
        "savings_rate": savings_rate,
        "flags": {"overspend": overspend},
        "advice": advice,
    }
