import React, { useState } from "react";

function TransactionModal({ type, onClose, onSubmit }) {
  const [amount, setAmount] = useState("");

  const handleSubmit = () => {
    if (!amount || Number(amount) <= 0) {
      alert("Enter valid amount");
      return;
    }

    // ✅ FIX: pass BOTH type and amount
    onSubmit(type, amount);

    setAmount("");
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3>{type} Money</h3>

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={styles.input}
        />

        <div style={styles.actions}>
          <button onClick={handleSubmit} style={styles.submit}>
            Confirm
          </button>

          <button onClick={onClose} style={styles.cancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default TransactionModal;

/* 🎨 STYLES */
const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  modal: {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "12px",
    width: "300px",
    color: "#fff",
    textAlign: "center"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "8px",
    border: "none"
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "15px"
  },

  submit: {
    flex: 1,
    padding: "10px",
    background: "#22c55e",
    border: "none",
    color: "#fff",
    borderRadius: "8px"
  },

  cancel: {
    flex: 1,
    padding: "10px",
    background: "red",
    border: "none",
    color: "#fff",
    borderRadius: "8px"
  }
};