import React, { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";
import "./Dashboard.css";

function Dashboard({ user, setUser }) {
  const [account, setAccount] = useState("");
  const [balance, setBalance] = useState("0");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [tx, setTx] = useState([]);
  const [insight, setInsight] = useState("No unusual activity");
  const [showProfile, setShowProfile] = useState(false);

  const connectWallet = async () => {
  if (!window.ethereum) {
    alert("Install MetaMask");
    return;
  }

  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: "0xaa36a7" }],
    });

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setAccount(accounts[0]);

    const provider = new ethers.BrowserProvider(window.ethereum);

    const balance = await provider.getBalance(accounts[0]);

    setBalance(ethers.formatEther(balance));
  } catch (err) {
    console.log(err);
  }
};

  const loadBalance = useCallback(async () => {
    try {
      if (!account || !window.ethereum) return;

      const provider = new ethers.BrowserProvider(window.ethereum);
      const bal = await provider.getBalance(account);

      setBalance(Number(ethers.formatEther(bal)).toFixed(4));
    } catch (err) {
      console.log(err);
    }
  }, [account]);

  useEffect(() => {
  loadBalance();
}, [loadBalance]);

  const sendTransaction = async () => {
    try {
      if (!window.ethereum) {
        alert("Install MetaMask");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const transaction = await signer.sendTransaction({
        to,
        value: ethers.parseEther(amount),
      });

      await transaction.wait();
      const newTx = {
        to,
        amount,
        time: new Date().toLocaleTimeString(),
      };

      setTx((prev) => [...prev, newTx]);

      if (Number(amount) > 1) {
        setInsight("AI Alert: High value transaction detected");
      } else {
        setInsight("AI Insight: Wallet activity normal");
      }

      loadBalance();

      alert("Transaction Successful");
    } catch (err) {
      console.log(err);
      alert(
        "Transaction failed. Make sure MetaMask account has Sepolia ETH"
      );
    }
  };
  return (
    <div className="dashboard">
      <div className="navbar">
        <h2>ChainWallet AI</h2>

        <div className="nav-right">
          <button onClick={connectWallet}>Connect Wallet</button>

          <button
            onClick={() =>
              window.open("https://metamask.io", "_blank")
            }
          >
            Create Wallet
          </button>

          <div className="profile-area">
            <button onClick={() => setShowProfile(!showProfile)}>
              👤
            </button>

            {showProfile && (
              <div className="profile-card">
                <h4>{user.name}</h4>
                 <p>{user.email}</p>
                <p>Login Active</p>

                <button
                  onClick={() => {
                    localStorage.removeItem("user");
                    setUser(null);
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <motion.div
        className="hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>Welcome, {user.name}</h1>
        <p>AI Powered Blockchain Wallet Dashboard</p>
        </motion.div>

      <div className="grid">
        <div className="card">
          <h3>Total Balance</h3>
          <h1>{balance} ETH</h1>
          <p>{account || "Wallet not connected"}</p>
        </div>

        <div className="card">
          <h3>Rewards</h3>
          <h1>250 Tokens</h1>
          <p>IoT Reward Incentives</p>
        </div>
      </div>

      <div className="card send-box">
        <h3>Send Transaction</h3>

        <input
          placeholder="Receiver Wallet Address"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />
         <input
          placeholder="Amount in ETH"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={sendTransaction}>Send</button>
      </div>

      <div className="card">
        <h3>Real Time Transaction Graph</h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={tx}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="amount" stroke="#2563eb" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3>AI Insights</h3>
        <p>{insight}</p>
      </div>

      <div className="card">
        <h3>Transaction History</h3>

        {tx.length === 0 ? (
          <p>No Transactions Yet</p>
        ) : (
          tx.map((t, i) => (
            <div className="tx-item" key={i}>
              <p>{t.to}</p>
              <p>{t.amount} ETH</p>
              <p>{t.time}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
  