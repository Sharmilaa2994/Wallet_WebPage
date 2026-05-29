import axios from "axios";

const API = "http://127.0.0.1:8000";

export const getBalance = async (address) => {
  const res = await axios.get(`${API}/balance/${address}`);
  return res.data.balance;
};

export const sendTx = async (to, amount) => {
  const res = await axios.post(`${API}/transfer`, { to, amount });
  return res.data;
};

export const getTx = async () => {
  const res = await axios.get(`${API}/transactions`);
  return res.data;
};

export const getInsight = async () => {
  const res = await axios.get(`${API}/insight`);
  return res.data;
};