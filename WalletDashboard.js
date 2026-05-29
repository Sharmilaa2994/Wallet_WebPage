import React, { useState } from "react";
import BalanceChart from "./BalanceChart";
import TransactionModal from "./TransactionModal";
import ContractUI from "./ContractUI";

function WalletDashboard() {
  const [balance, setBalance] = useState(500);
  const [transactions, setTransactions] = useState([]);
  const [rewards, setRewards] = useState([]);
  const [chartData, setChartData] = useState([{ id: 1, balance: 500 }]);

  const [modal, setModal] = useState(null);

  // 🎁 Reward Pool
  const rewardPool = [
    { brand: "Amazon", cashback: 50, offer: "10% OFF", icon: "🛒" },
    { brand: "Swiggy", cashback: 75, offer: "Free Delivery", icon: "🍔" },
    { brand: "Flipkart", cashback: 100, offer: "15% OFF", icon: "💰" },
     { brand: "Amazon", title: "₹50 Gift Card", icon: "🛒" },
    { brand: "Swiggy", title: "30% OFF Food", icon: "🍔" },
    { brand: "Zomato", title: "Free Delivery", icon: "🍕" },
    { brand: "Flipkart", title: "₹100 Cashback", icon: "💰" },
    { brand: "Meesho", title: "Flat ₹75 OFF", icon: "🛍️" },
    { brand: "BigBasket", title: "20% OFF Groceries", icon: "🥦" }
  ];

  const getReward = () =>
    rewardPool[Math.floor(Math.random() * rewardPool.length)];

  // 🔁 TRANSACTION
  const handleTransaction = (type, amount) => {
    if (!amount || amount <= 0) return;

    let newBalance = balance;

    if (type === "Send") {
      if (balance < amount) return alert("Insufficient balance");
      newBalance -= amount;
    } else {
      newBalance += amount;
    }

    setBalance(newBalance);

    const tx = {
      id: Date.now(),
      type,
      amount
    };

    const updated = [tx, ...transactions];
    setTransactions(updated);

    // 📊 Chart update
    setChartData((prev) => [
      ...prev,
      { id: prev.length + 1, balance: newBalance }
    ]);

    // 🎁 Reward every 5 tx
    if (updated.length % 5 === 0) {
      setRewards((prev) => [getReward(), ...prev]);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* 💰 BALANCE */}
        <div style={styles.balanceCard}>
          <h3>💰 Total Balance</h3>
          <h1>₹ {balance}</h1>
          <BalanceChart data={chartData} />
        </div>

        {/* ⚡ ACTIONS */}
        <div style={styles.actions}>
          {["Send", "Receive", "Deposit"].map((b) => (
            <button key={b} onClick={() => setModal(b)}>
              {b}
            </button>
          ))}
        </div>

        {/* 📜 CONTRACT */}
        <ContractUI onExecute={(amt) => handleTransaction("Deposit", amt)} />

        {/* 🎁 REWARDS */}
        <div style={styles.card}>
          <h3>🎁 Rewards</h3>
          {rewards.length === 0 ? (
            <p>No rewards yet</p>
          ) : (
            rewards.map((r, i) => (
              <div key={i} style={styles.reward}>
                {r.icon} {r.brand} - {r.offer} (₹{r.cashback})
              </div>
            ))
          )}
        </div>

        {/* 📊 ANALYTICS */}
        <div style={styles.card}>
          <h3>📊 Analytics</h3>
          <p>Total Transactions: {transactions.length}</p>
          <p>Total Rewards: {rewards.length}</p>
          <p>Current Balance: ₹ {balance}</p>
        </div>

        {/* MODAL */}
        {modal && (
          <TransactionModal
            type={modal}
            onClose={() => setModal(null)}
            onSubmit={handleTransaction}
          />
        )}

      </div>
    </div>
  );
}

export default WalletDashboard;

/* 🎨 STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#020617",
    display: "flex",
    justifyContent: "center"
  },

  container: {
    width: "360px",
    padding: "15px",
    color: "#fff"
  },

  balanceCard: {
    background: "linear-gradient(135deg,#6366f1,#22c55e)",
    padding: "20px",
    borderRadius: "15px"
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px"
  },

  card: {
    background: "#0f172a",
    padding: "15px",
    borderRadius: "12px",
    marginTop: "10px"
  },

  reward: {
    background: "#1e293b",
    padding: "10px",
    marginTop: "5px",
    borderRadius: "10px"
  }
};