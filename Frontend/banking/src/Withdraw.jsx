import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Withdraw() {
  const navigate = useNavigate();

  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const numericAccount = Number(accountNumber);
    const numericAmount = Number(amount);

    if (
      !accountNumber.trim() ||
      !Number.isSafeInteger(numericAccount) ||
      numericAccount <= 0
    ) {
      setMessage("Please enter a valid account number.");
      return;
    }

    if (
      !Number.isSafeInteger(numericAmount) ||
      numericAmount <= 0
    ) {
      setMessage("Enter a positive whole-number amount.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/transaction/withdraw/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            account_number: numericAccount,
            amount: numericAmount,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Withdrawal request failed.");
      }

      setMessage(
        data.message || data.status || "Withdrawal request completed."
      );

      if (data.message === "Money debited successfully") {
        setAccountNumber("");
        setAmount("");
      }
    } catch (error) {
      console.error("Withdraw error:", error);
      setMessage(
        "Unable to process withdrawal. Check the account number and Django server."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1>Withdraw Money</h1>
        <p style={styles.subtitle}>
          Withdraw money from an existing ShivaBank account.
        </p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Account number</label>
          <input
            style={styles.input}
            type="number"
            value={accountNumber}
            onChange={(event) => setAccountNumber(event.target.value)}
            placeholder="Enter account number"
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
            {loading ? "Processing..." : "Withdraw"}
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

export default Withdraw;