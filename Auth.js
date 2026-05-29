import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Auth.css";

function Auth({ setUser }) {
  const [signup, setSignup] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const submit = () => {
    if (!form.email || !form.password) {
      alert("Fill all fields");
      return;
    }

    localStorage.setItem("user", JSON.stringify(form));
    setUser(form);
  };

  return (
    <div className="auth-page">
      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
         >
        <h1>ChainWallet AI</h1>
        <p>Secure Blockchain Wallet Platform</p>

        {signup && (
          <input
            type="text"
            placeholder="Full Name"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
        )}

        <input
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
            }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button onClick={submit}>
          {signup ? "Create Account" : "Login"}
        </button>

        <span onClick={() => setSignup(!signup)}>
          {signup
            ? "Already have account?"
            : "Create new account"}
        </span>
      </motion.div>
    </div>
  );
}
export default Auth;