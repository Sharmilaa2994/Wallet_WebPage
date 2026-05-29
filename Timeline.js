import React from "react";

function Timeline({ data, dark }) {
  return (
    <div>
      {data.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            gap: "10px",
            padding: "10px",
            marginBottom: "8px",
            borderRadius: "10px",
            background: dark ? "#0f172a" : "#fff",
            color: dark ? "#e2e8f0" : "#000",
            animation: "fadeSlide 0.4s ease"
          }}
        >
          <div>{getIcon(item.type)}</div>
          <div>
            <div>{item.label}</div>
            <small>{item.time}</small>
          </div>
        </div>
      ))}
    </div>
  );
}

const getIcon = (type) => {
  if (type === "Send") return "🔻";
  if (type === "Receive") return "🔺";
  if (type === "Reward") return "🎁";
  return "💰";
};

export default Timeline;