from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ TEMP STORAGE (acts like DB)
balances = {}
transactions = []

class Tx(BaseModel):
    to: str
    amount: int

# ✅ GET BALANCE
@app.get("/balance/{address}")
def get_balance(address: str):
    return {"balance": balances.get(address, 600000)}  # default demo balance

# ✅ SEND TOKENS (SAVE TX)
@app.post("/transfer")
def transfer(tx: Tx):
    balances[tx.to] = balances.get(tx.to, 0) + tx.amount

    transactions.append({
        "to": tx.to,
        "amount": tx.amount,
        "time": datetime.now().strftime("%H:%M:%S")
    })

    return {"status": "success"}

# ✅ GET TRANSACTIONS
@app.get("/transactions")
def get_transactions():
    return transactions

# ✅ AI INSIGHT
@app.get("/insight")
def insight():
    if len(transactions) > 5:
        return {"message": "🚨 High activity detected"}
    return {"message": "✅ Normal usage"}