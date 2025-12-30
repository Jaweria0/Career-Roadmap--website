import React, { useState } from "react";
import SignupForm from "./Signup.jsx";
import LoginForm from "./loginForm.jsx";

function AuthPage() {
  const [isLogin, setIsLogin] = useState(false);

  const toggleForm = () => setIsLogin(!isLogin);

  return (
    <div>
      {isLogin ? <LoginForm /> : <SignupForm />}
      <div style={{ textAlign: "center", marginTop: "10px" }}>
        <button
          onClick={toggleForm}
          style={{
            background: "none",
            border: "none",
            color: "#0077ff",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          {isLogin
            ? "Don't have an account? Signup"
            : "Already have an account? Login"}
        </button>
      </div>
    </div>
  );
}

export default AuthPage;
