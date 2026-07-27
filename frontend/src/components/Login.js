import { useState } from "react";

const API = "http://localhost:7777";

function Login() {
  const [mode, setMode] = useState("login"); // "login" or "register"
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) return;

    const endpoint = mode === "login" ? "/login" : "/register";

    fetch(API + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    })
      .then((res) => res.json())
      .then((data) => {
        if (mode === "login") {
          if (data.token) {
            localStorage.setItem("token", data.token);
            // App.js only reads the token on mount, so reload to pick it up
            window.location.reload();
          } else {
            setMessage(data.message || "Login failed");
          }
        } else {
          if (data.message) {
            setMessage(
              data.message === "User registered"
                ? "Registered! You can log in now."
                : data.message
            );
            if (data.message === "User registered") {
              setMode("login");
            }
          }
        }
      })
      .catch(() => setMessage("Something went wrong. Is the server running?"));
  };

  return (
    <div style={{ padding: "20px", maxWidth: "300px" }}>
      <h1>{mode === "login" ? "Login" : "Register"}</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button type="submit" style={{ width: "100%", padding: "8px" }}>
          {mode === "login" ? "Login" : "Register"}
        </button>
      </form>

      {message && <p style={{ color: "#e74c3c" }}>{message}</p>}

      <p style={{ marginTop: "10px" }}>
        {mode === "login" ? (
          <>
            Don't have an account?{" "}
            <button onClick={() => { setMode("register"); setMessage(""); }}>
              Register
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button onClick={() => { setMode("login"); setMessage(""); }}>
              Login
            </button>
          </>
        )}
      </p>
    </div>
  );
}

export default Login;
