import React, { useState } from "react";
import "./App.css"; 

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isLogin) {
      alert(`Logging in with\nUsername: ${username}\nPassword: ${password}`);
    } else {
      alert(`Signing up with\nEmail: ${email}\nUsername: ${username}\nPassword: ${password}`);
    }
  };

  return (
    <div className="auth-container">
      <table className="auth-table">
        <thead>
          <tr>
            <th colSpan="2">
              <h1>{isLogin ? "Login" : "Sign Up"}</h1>
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="switch-btn"
              >
                Switch to {isLogin ? "Sign Up" : "Login"}
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {!isLogin && (
            <tr>
              <td colSpan="2">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </td>
            </tr>
          )}
          <tr>
            <td colSpan="2">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </td>
          </tr>
          <tr>
            <td colSpan="2">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </td>
          </tr>
          <tr>
            <td colSpan="2">
              <button onClick={handleSubmit} className="submit-btn">
                {isLogin ? "Login" : "Sign Up"}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
