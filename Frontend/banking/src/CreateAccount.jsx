import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateAccount() {
  const navigate = useNavigate();

  const [user, setUser] = useState("");
  const [accountType, setAccountType] = useState("savings");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!user.trim()) {
      setMessage("Please enter a user ID or username.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/accounts/create/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user: user.trim(),
            account_type: accountType,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Unable to create the account.");
      }

      if (
        data.status &&
        typeof data.status === "string"
      ) {
        setMessage(data.status);
        return;
      }

      setMessage("Account creation request completed.");
    } catch (error) {
      console.error("Create account error:", error);
      setMessage("Could not create the account. Check your Django server and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1>Create Bank Account</h1>
        <p style={styles.subtitle}>
          Open a new account with ShivaBank.
        </p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>User ID or username</label>
          <input
            style={styles.input}
            type="text"
            value={user}
            onChange={(event) => setUser(event.target.value)}
            placeholder="Enter user ID or username"
            required
          />

          <label style={styles.label}>Account type</label>
          <select
            style={styles.input}
            value={accountType}
            onChange={(event) => setAccountType(event.target.value)}
          >
            <option value="savings">Savings</option>
            <option value="current">Current</option>
          </select>

          <button
            style={styles.button}
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Account"}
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
    background: "#ffffff",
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
    marginBottom: "8px",
    marginTop: "16px",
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
    color: "#ffffff",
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

export default CreateAccount;