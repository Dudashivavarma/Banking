import "./ViewAccount.css";

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ViewAccount() {
  const { accountNumber } = useParams();
  const navigate = useNavigate();

  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAccount() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/accounts/viewaccount/`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch accounts.");
        }

        const data = await response.json();
        const accounts = Array.isArray(data.Status) ? data.Status : [];

        const selectedAccount = accounts.find(
          (item) =>
            String(item.account_number) === String(accountNumber)
        );

        if (!selectedAccount) {
          throw new Error(`Account ${accountNumber} was not found.`);
        }

        setAccount(selectedAccount);
      } catch (err) {
        setError(err.message || "Unable to load account.");
      } finally {
        setLoading(false);
      }
    }

    fetchAccount();
  }, [accountNumber]);

  if (loading) return <p>Loading account details...</p>;

  return (
  <div className="view-account-page">
    <div className="view-account-container">
      <button
        className="back-dashboard-btn"
        onClick={() => navigate("/dashboard")}
      >
        ← Back to Dashboard
      </button>

      <header className="view-account-header">
        <p className="view-account-eyebrow">CHIKLI BANK · PERSONAL BANKING</p>
        <h1>Manage Account</h1>
        <p>View your bank account information and current balance.</p>
      </header>

      {loading && (
        <div className="account-message">Loading account details...</div>
      )}

      {!loading && error && (
        <div className="account-message account-error">{error}</div>
      )}

      {!loading && !error && account && (
        <div className="account-details-card">
          <div className="account-details-top">
            <div className="account-details-icon">₹</div>

            <div>
              <p className="account-label">Account Number</p>
              <h2>{account.account_number}</h2>
              <p className="account-type-text">
                {account.account_type || "Bank Account"}
              </p>
            </div>

            <span
              className={`account-status ${
                account.status?.toLowerCase() === "active"
                  ? "account-status-active"
                  : "account-status-other"
              }`}
            >
              {account.status || "Unknown"}
            </span>
          </div>

          <div className="account-balance-panel">
            <p>Available Balance</p>
            <h2>
              ₹
              {Number(account.balance || 0).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </h2>
          </div>

          <div className="account-information">
            <h3>Account Information</h3>

            <div className="account-information-row">
              <span>Account Number</span>
              <strong>{account.account_number}</strong>
            </div>

            <div className="account-information-row">
              <span>Account Type</span>
              <strong>{account.account_type || "Not available"}</strong>
            </div>

            <div className="account-information-row">
              <span>Account Status</span>
              <strong>{account.status || "Unknown"}</strong>
            </div>
          </div>
        </div>
      )}

      <footer className="view-account-footer">
        CHIKLI BANK · Banking System Project
      </footer>
    </div>
  </div>
)}
export default ViewAccount;