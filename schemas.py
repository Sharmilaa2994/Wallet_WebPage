from pydantic import BaseModel

class UserCreate(BaseModel):
    name: str

class WalletCreate(BaseModel):
    user_id: int

class TransferRequest(BaseModel):
    sender_id: int
    receiver_id: int
    amount: int