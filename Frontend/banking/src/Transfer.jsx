import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Transfer() {
  const navigate = useNavigate();

  const [senderAccount, setSenderAccount] = useState("");
  const [receiverAccount, setReceiverAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const sender = Number(senderAccount);
    const receiver = Number(receiverAccount);
    const numericAmount = Number(amount);

    if (
      !Number.isSafeInteger(sender) ||
      sender <= 0 ||
      !Number.isSafeInteger(receiver) ||
      receiver <= 0
    ) {
      setMessage("Enter valid sender and receiver account numbers.");
      return;
    }

    if (sender === receiver) {
      setMessage("Sender and receiver accounts must be different.");
      return;
    }

    if (!Number.isSafeInteger(numericAmount) || numericAmount <= 0) {
      setMessage("Enter a positive whole-number amount.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
       	`${import.meta.env.VITE_API_BASE_URL}/transaction/transfer/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sender_account: sender,
            receiver_account: receiver,
            amount: numericAmount,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Transfer request failed.");
      }

      setMessage(data.status || data.message || "Transfer request completed.");

      if (data.status === "Money transferred successfully") {
        setSenderAccount("");
        setReceiverAccount("");
        setAmount("");
      }
    } catch (error) {
      console.error("Transfer error:", error);
      setMessage(
        "Unable to process transfer. Check the account numbers and Django server."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1>Transfer Money</h1>
        <p style={styles.subtitle}>
          Transfer money between ShivaBank accounts.
        </p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>From account</label>
          <input
            style={styles.input}
            type="number"
            value={senderAccount}
            onChange={(event) => setSenderAccount(event.target.value)}
            placeholder="Sender account number"
            required
          />

          <label style={styles.label}>To account</label>
          <input
            style={styles.input}
            type="number"
            value={receiverAccount}
            onChange={(event) => setReceiverAccount(event.target.value)}
            placeholder="Receiver account number"
            required
          />

          <label style={styles.label}>Amount (₹)</label>
          <input
            style={styles.input}
            type="number"
            min="1"
            step="1"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Enter amount"
            required
          />

          <button
            style={styles.button}
            type="submit"
            disabled={loading}
          >
            {loading ? "Transferring..." : "Transfer Money"}
          </button>
        </form>

        {message && <p style={styles.message}>{message}</p>}

        <button
          style={styles.backButton}
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f3f6fb",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    background: "#fff",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
  },
  subtitle: {
    color: "#64748b",
    marginBottom: "24px",
  },
  label: {
    display: "block",
    marginTop: "16px",
    marginBottom: "8px",
    fontWeight: "bold",
  },
  input: {
    boxSizing: "border-box",
    width: "100%",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "15px",
  },
  button: {
    width: "100%",
    marginTop: "24px",
    padding: "13px",
    border: "none",
    borderRadius: "8px",
    background: "#1d4ed8",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  },
  message: {
    marginTop: "16px",
    overflowWrap: "anywhere",
  },
  backButton: {
    marginTop: "16px",
    padding: "10px",
    background: "transparent",
    border: "none",
    color: "#1d4ed8",
    cursor: "pointer",
  },
};

export default Transfer;