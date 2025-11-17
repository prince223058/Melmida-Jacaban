// src/App.jsx
import { useState, useEffect } from "react";
import Cars from "./cars.jsx";
import LoginForm from "./LoginForm.jsx"; // import the login form
import "./assets/bootstrap.min.css";
import "./app.css";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showLanding, setShowLanding] = useState(true);
  const [user, setUser] = useState(null); // User state

  // Simulate loading
  useEffect(() => {
    setTimeout(() => setIsLoading(false), 200);
  }, []);

  // Callback for successful login
  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setShowLanding(false);
  };

  // Log out function
  const handleLogout = () => {
    setUser(null);
    setShowLanding(true);
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <h4>Loading...</h4>
      </div>
    );
  }

  // Landing Page with LoginForm
  if (showLanding) {
    return <LoginForm onLogin={handleLogin} />;
  }

  // Main Page
  return (
    <div className="youtube-app">

      {/* Navbar */}
      <nav className="youtube-navbar">
        <div className="nav-left">
          <span className="brand-logo">🚗 CarTube</span>
        </div>
        <div className="nav-right">
          <div
            className="profile-icon"
            style={{ cursor: "pointer" }}
            onClick={handleLogout}
            title="Click to log out"
          >
            👤 {user.full_name}
          </div>
        </div>
      </nav>

      <main className="youtube-content">
        <Cars user={user} />
      </main>

      <footer className="youtube-footer">
        © {new Date().getFullYear()} CarTube — All rights reserved
      </footer>

    </div>
  );
}

export default App;
