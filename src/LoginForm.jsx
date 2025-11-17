import { useState } from "react";

export default function LoginForm({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (username === "pj" && password === "pg") {
      onLogin({ id: 1, full_name: "PJ" });
      setError("");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="landing-container">
      <h1 className="landing-title">CarTube</h1>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="login-input"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="login-input"
      />
      <button className="enter-btn" onClick={handleLogin}>Log In</button>
      {error && <p className="login-error">{error}</p>}
    </div>
  );
}
