import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function SignupForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    setMessage("");
    setMessageType("");

    if (!username.trim() || !email.trim() || !password.trim()) {
      setMessage("All fields are required");
      setMessageType("error");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost/php-backend/signup.php",
        {
          name: username.trim(), // must match PHP key 'name'
          email: email.trim(),
          password: password,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = response.data;

      if (data.success) {
        setMessage(data.message);
        setMessageType("success");

        setUsername("");
        setEmail("");
        setPassword("");
      } else {
        setMessage(data.message || "Signup failed");
        setMessageType("error");
      }
    } catch (err) {
      console.error("Signup error:", err);
      setMessage("Error connecting to backend");
      setMessageType("error");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        width: "350px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Signup</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ width: "100%", padding: "8px", margin: "10px 0" }}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: "8px", margin: "10px 0" }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: "8px", margin: "10px 0" }}
      />

      <button
        onClick={handleSignup}
        disabled={loading}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#ff6600",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: "bold",
        }}
      >
        {loading ? "Signing up..." : "Signup"}
      </button>

      {message && (
        <p
          style={{
            color: messageType === "success" ? "green" : "red",
            marginTop: "15px",
            textAlign: "center",
          }}
        >
          {message}
        </p>
      )}

      <p style={{ textAlign: "center", marginTop: "15px" }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default SignupForm;
