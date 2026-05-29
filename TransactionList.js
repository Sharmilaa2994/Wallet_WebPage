import React from "react";

function TransactionList({ transactions }) {
  return transactions.map((tx) => (
    <div key={tx.id} style={styles.card}>
      {tx.type} ₹{tx.amount}
    </div>
  ));
}

export default TransactionList;

const styles = {
  card: {
    background: "#1e293b",
    padding: "10px",
    marginTop: "5px",
    color: "#fff",
    borderRadius: "8px"
  }
};