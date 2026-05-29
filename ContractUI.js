import React, { useState } from "react";

function ContractUI({ onExecute }) {
  const [amount, setAmount] = useState("");

  return (
    <div style={{ background: "#e5e7eb", padding: "15px", borderRadius: "12px" }}>
      <h3 style={{ color: "#4f46e5" }}>⚙ Smart Contract</h3>

      <input
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ width: "100%", padding: "10px", marginTop: "10px" }}
      />

      <button
        onClick={() => {
          onExecute(Number(amount));
          setAmount("");
        }}
        style={{
          width: "100%",
          marginTop: "10px",
          padding: "10px",
          background: "#22c55e",
          color: "#fff",
          border: "none"
        }}
      >
        Execute
      </button>
    </div>
  );
}

export default ContractUI;