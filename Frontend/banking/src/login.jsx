import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
       `${import.meta.env.VITE_API_BASE_URL}/users/login/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        }
      );

      const resultText = await response.text();

      let data;

      try {
        data = JSON.parse(resultText);
      } catch {
        data = { status: resultText };
      }

      if (!response.ok) {
        setMessage("Request failed. Please try again.");
      }
        else if (
        data.status === "Login successfully...!"
        ) {
        navigate("/dashboard");
        } else {
        setMessage(data.status || "Login failed.");
        }

    }
    catch (error) {
  console.error("Login error:", error);
  setMessage("Connection error: " + error.message);
}
    finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleLogin}>
        <h1>CHIKLI BANK</h1>
        <p className="subtitle">Login to your account</p>

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {message && (
          <p className="login-message" role="status">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}

export default Login;
