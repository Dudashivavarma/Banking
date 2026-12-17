import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  async function fetchAccounts() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/accounts/viewaccount/`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch accounts from Django.");
      }

      const data = await response.json();

      setAccounts(Array.isArray(data.Status) ? data.Status : []);
      setLastUpdated(new Date());
    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Unable to load accounts. Check that Django is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAccounts();
  }, [location.pathname]);

  const totalBalance = accounts.reduce(
    (total, account) => total + Number(account.balance || 0),
    0
  );

  const activeAccounts = accounts.filter(
    (account) => account.status?.toLowerCase() === "active"
  ).length;
function handleAction(action, accountNumber = null) {
  if (action === "Create account") {
    navigate("/create-account");
  } else if (action === "Manage Account") {
    navigate(`/view-account/${accountNumber}`);
  } else if (action === "Deposit") {
    navigate("/deposit");
  } else if (action === "Withdraw") {
    navigate("/withdraw");
  } else if (action === "Transfer") {
    navigate("/transfer");
  } else {
    alert(`${action} page will be connected next.`);
  }
}

  function handleLogout() {
    window.location.href = "/";
  }

  return (
    <div className="bank-layout">
      <aside className="sidebar">
        <div className="brand">
          
<img
  src={`${import.meta.env.BASE_URL}CB_logo.png`}
  alt="CHIKLI BANK logo"
  className="brand-icon"
/>


          <div>
            <h2>CHIKLI BANK</h2>
            <span>Personal Banking</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-heading">MENU</p>

          <div className="nav-item active">
            <span>▦</span> Dashboard
          </div>

          <button
            className="nav-item"
            onClick={() => handleAction("Create account")}
          >
            <span>＋</span> Create Account
          </button>

          <button
            className="nav-item"
            onClick={() => handleAction("Transactions")}
          >
            <span>⇄</span> Transactions
          </button>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          ↪ Log out
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">YOUR FINANCES</p>
            <h1>Dashboard</h1>
            <p className="welcome-text">
              Welcome to your banking overview.
            </p>
          </div>

          <button
            className="refresh-button"
            onClick={fetchAccounts}
            disabled={loading}
          >
            ↻ {loading ? "Loading..." : "Refresh"}
          </button>
        </header>

        <section className="balance-banner">
          <div>
            <p>Total balance across loaded accounts</p>
            <h2>
              {loading
                ? "Loading..."
                : `₹${totalBalance.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}`}
            </h2>
            <span className="balance-note">
              Based on the accounts returned by Django
            </span>
          </div>

          <div className="balance-symbol">₹</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">▣</div>
            <p>Total accounts</p>
            <h3>{loading ? "—" : accounts.length}</h3>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Active accounts</p>
            <h3>{loading ? "—" : activeAccounts}</h3>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">₹</div>
            <p>Total balance</p>
            <h3 className="small-balance">
              {loading
                ? "—"
                : `₹${totalBalance.toLocaleString("en-IN", {
                    maximumFractionDigits: 2,
                  })}`}
            </h3>
          </div>
        </section>

        <section className="quick-section">
          <div className="section-heading">
            <div>
              <h2>Quick actions</h2>
              <p>Manage your money easily.</p>
            </div>
          </div>

          <div className="actions-grid">
            <button
              className="action-card"
              onClick={() => handleAction("Deposit")}
            >
              <span className="action-icon deposit">↓</span>
              <strong>Deposit</strong>
              <small>Add money to an account</small>
            </button>

            <button
              className="action-card"
              onClick={() => handleAction("Withdraw")}
            >
              <span className="action-icon withdraw">↑</span>
              <strong>Withdraw</strong>
              <small>Withdraw from an account</small>
            </button>

            <button
              className="action-card"
              onClick={() => handleAction("Transfer")}
            >
              <span className="action-icon transfer">⇄</span>
              <strong>Transfer</strong>
              <small>Move money between accounts</small>
            </button>

            <button
              className="action-card"
              onClick={() => handleAction("Create account")}
            >
              <span className="action-icon create">＋</span>
              <strong>New account</strong>
              <small>Open a bank account</small>
            </button>
          </div>
        </section>

        <section className="accounts-section">
          <div className="section-heading">
            <div>
              <h2>Your accounts</h2>
              <p>Account information from your Django backend.</p>
            </div>

            <span className="account-count">
              {accounts.length} account(s)
            </span>
          </div>

          {loading && (
            <div className="status-box">Loading your accounts...</div>
          )}

          {!loading && error && (
            <div className="error-box">
              <p>{error}</p>
              <button onClick={fetchAccounts}>Try again</button>
            </div>
          )}

          {!loading && !error && accounts.length === 0 && (
            <div className="status-box">
              <h3>No accounts found</h3>
              <p>Create an account to see it listed here.</p>
            </div>
          )}

          {!loading && !error && accounts.length > 0 && (
            <div className="accounts-list">
              {accounts.map((account) => (
                <article
                  className="account-card"
                  key={account.id ?? account.account_number}
                >
                  <div className="account-card-top">
                    <div className="account-type-icon">▣</div>

                    <div className="account-title">
                      <h3>{account.account_type || "Bank Account"}</h3>
                      <p>
                        Account number:{" "}
                        {account.account_number ?? "Not available"}
                      </p>
                    </div>

                    <span
                      className={`status-pill ${
                        account.status?.toLowerCase() === "active"
                          ? "status-active"
                          : "status-other"
                      }`}
                    >
                      {account.status || "Unknown"}
                    </span>
                  </div>

                  <div className="account-card-bottom">
                    <div>
                      <p>Available balance</p>
                      <h3>
                        ₹
                        {Number(account.balance || 0).toLocaleString(
                          "en-IN",
                          {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          }
                        )}
                      </h3>
                    </div>

                    <button
  className="view-button"
  onClick={() =>
    handleAction("Manage Account", account.account_number)
  }
>
  Manage →
</button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {lastUpdated && !loading && !error && (
            <p className="updated-time">
              Last refreshed: {lastUpdated.toLocaleTimeString()}
            </p>
          )}
        </section>

        <footer className="dashboard-footer">
          CHIKLI BANK · Banking System Project
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;