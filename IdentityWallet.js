import React, { useState, useEffect } from "react";

function IdentityWallet({ onComplete }) {
  const [step, setStep] = useState(1);

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [wallet, setWallet] = useState({
    address: "",
    linked: false
  });

  const [generatedOTP, setGeneratedOTP] = useState("");
  const [enteredOTP, setEnteredOTP] = useState("");
  const [timer, setTimer] = useState(0);

  // ⏱ TIMER
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  // 📱 SEND OTP
  const sendOTP = () => {
    if (!user.phone) return alert("Enter phone number");

    const otp = Math.floor(1000 + Math.random() * 9000);
    setGeneratedOTP(otp.toString());

    alert("Demo OTP: " + otp);
    setTimer(30);
    setStep(2);
  };

  const resendOTP = () => sendOTP();

  // 🔐 VERIFY OTP
  const verifyOTP = () => {
    if (enteredOTP === generatedOTP) {
      alert("OTP Verified ✅");
      setStep(3);
    } else {
      alert("Invalid OTP ❌");
    }
  };

  // 🔗 WALLET
  const generateWallet = () => {
    const address = "0x" + Math.random().toString(16).substring(2, 10);
    setWallet({ address, linked: true });
  };

  // ✅ COMPLETE
  const handleComplete = () => {
    if (!wallet.linked) return alert("Link wallet first");
    onComplete({ user, wallet });
  };

  const progress = (step / 4) * 100;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2>🔐 Identity & Wallet Setup</h2>

        {/* PROGRESS */}
        <div style={styles.progressWrapper}>
          <div style={{ ...styles.progressBar, width: `${progress}%` }} />
        </div>
        <p style={styles.stepText}>Step {step} / 4</p>

        {/* STEP 1 */}
        {step === 1 && (
          <div style={styles.card}>
            <h3>👤 Enter Details</h3>

            <input
              placeholder="Name"
              value={user.name}
              onChange={(e) =>
                setUser({ ...user, name: e.target.value })
              }
              style={styles.input}
            />

            <input
              placeholder="Email"
              value={user.email}
              onChange={(e) =>
                setUser({ ...user, email: e.target.value })
              }
              style={styles.input}
            />

            <input
              placeholder="Phone"
              value={user.phone}
              onChange={(e) =>
                setUser({ ...user, phone: e.target.value })
              }
              style={styles.input}
            />

            <button onClick={sendOTP} style={styles.btn}>
              Send OTP 📱
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div style={styles.card}>
            <h3>🔐 Enter OTP</h3>

            <input
              placeholder="Enter OTP"
              value={enteredOTP}
              onChange={(e) => setEnteredOTP(e.target.value)}
              style={styles.input}
            />

            <button onClick={verifyOTP} style={styles.success}>
              Verify OTP
            </button>

            {timer > 0 ? (
              <p style={styles.timer}>Resend in {timer}s</p>
            ) : (
              <button onClick={resendOTP} style={styles.linkBtn}>
                Resend OTP
              </button>
            )}

            {/* ⬇️ BOTTOM NAV */}
            <div style={styles.bottomNav}>
              <button onClick={() => setStep(1)} style={styles.backBtn}>
                ⬅ Back
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div style={styles.card}>
            <h3>🔗 Link Wallet</h3>

            {wallet.linked ? (
              <>
                <p>✅ Wallet Linked</p>
                <p style={styles.address}>{wallet.address}</p>
              </>
            ) : (
              <button onClick={generateWallet} style={styles.btn}>
                Generate Wallet
              </button>
            )}

            <button onClick={() => setStep(4)} style={styles.btn}>
              Next →
            </button>

            {/* ⬇️ BOTTOM NAV */}
            <div style={styles.bottomNav}>
              <button onClick={() => setStep(2)} style={styles.backBtn}>
                ⬅ Back
              </button>
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div style={styles.card}>
            <h3>✅ Confirm</h3>

            <p><b>Name:</b> {user.name}</p>
            <p><b>Phone:</b> {user.phone}</p>
            <p><b>Wallet:</b></p>
            <p style={styles.address}>{wallet.address}</p>

            <button onClick={handleComplete} style={styles.success}>
              Complete Setup 🚀
            </button>

            {/* ⬇️ BOTTOM NAV */}
            <div style={styles.bottomNav}>
              <button onClick={() => setStep(3)} style={styles.backBtn}>
                ⬅ Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default IdentityWallet;

/* 🎨 STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#020617",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  container: {
    width: "320px",
    color: "#fff"
  },

  progressWrapper: {
    height: "6px",
    background: "#1e293b",
    borderRadius: "10px",
    marginTop: "10px"
  },

  progressBar: {
    height: "100%",
    background: "#22c55e",
    borderRadius: "10px",
    transition: "width 0.4s"
  },

  stepText: {
    textAlign: "right",
    fontSize: "12px",
    color: "#94a3b8"
  },

  card: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "12px",
    marginTop: "10px"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "8px",
    border: "none"
  },

  btn: {
    marginTop: "15px",
    width: "100%",
    padding: "10px",
    background: "#6366f1",
    color: "#fff",
    border: "none",
    borderRadius: "8px"
  },

  success: {
    marginTop: "15px",
    width: "100%",
    padding: "10px",
    background: "#22c55e",
    color: "#fff",
    border: "none",
    borderRadius: "8px"
  },

  linkBtn: {
    marginTop: "10px",
    background: "transparent",
    color: "#22c55e",
    border: "none"
  },

  timer: {
    marginTop: "10px",
    color: "#94a3b8"
  },

  address: {
    fontSize: "12px",
    color: "#22c55e"
  },

  bottomNav: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "space-between"
  },

  backBtn: {
    padding: "8px 12px",
    background: "#1e293b",
    color: "#fff",
    border: "none",
    borderRadius: "8px"
  }
};