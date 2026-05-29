import React, { useEffect, useState } from "react";
import { getBalance, sendTx } from "./api";
import { ethers } from "ethers";
import "./wallet.css";

function Wallet() {
  const [account, setAccount] = useState("");
  const [balance, setBalance] = useState(0);
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [history, setHistory] = useState([]);

  const connectWallet = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    setAccount(accounts[0]);
  };

  const loadBalance = async () => {
    if (!account) return;
    const res = await getBalance(account);
    setBalance(res.balance);
  };

  const handleSend = async () => {
    const time = new Date().toLocaleTimeString();
    await sendTx(to, amount);

    setHistory([...history, { to, amount, time }]);
    loadBalance();
  };

  const getInsight = () => {
    const total = history.reduce((a, b) => a + Number(b.amount), 0);
    if (total > 1000) return "⚠️ High spending";
    if (total > 500) return "📊 Moderate usage";
    return "✅ Low usage";
  };

  useEffect(() => {
    loadBalance();
  }, [account]);

  return (
    <div className="container">
      <h1>💰 Web3 Wallet</h1>

      <button className="connect" onClick={connectWallet}>
        🔗 Connect MetaMask
      </button>

      <div className="card">
        <p>{account}</p>
        <h2>Balance: {balance}</h2>
      </div>

      <div className="card">
        <input placeholder="To Address" onChange={(e) => setTo(e.target.value)} />
        <input placeholder="Amount" onChange={(e) => setAmount(e.target.value)} />
        <button onClick={handleSend}>Send</button>
      </div>

      <div className="card">
        <h3>🤖 AI Insight</h3>
        <p>{getInsight()}</p>
      </div>

      <div className="card">
        <h3>🧾 Transactions</h3>
        {history.map((tx, i) => (
          <div key={i} className="tx">
            <span>{tx.to}</span>
            <span>{tx.amount}</span>
            <span>{tx.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wallet;