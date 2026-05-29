from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)


class Wallet(Base):
    __tablename__ = "wallets"

    id = Column(Integer, primary_key=True)
    address = Column(String)
    private_key = Column(String)
    user_id = Column(Integer, ForeignKey("users.id"))
    balance = Column(Integer, default=0)


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True)
    sender_id = Column(Integer)
    receiver_id = Column(Integer)
    amount = Column(Integer)
    timestamp = Column(DateTime, default=datetime.utcnow)


class IoTData(Base):
    __tablename__ = "iot_data"

    id = Column(Integer, primary_key=True)
    data = Column(String)


class Reward(Base):
    __tablename__ = "rewards"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer)
    amount = Column(Integer)
    source = Column(String)
    timestamp = Column(DateTime, default=datetime.utcnow)