import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1); // Step 1: enter email, Step 2: reset password
  const [error, setError] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("code254_student"));

    if (!storedUser || storedUser.email !== email) {
      setError("Email not found. Please check or register first.");
      return;
    }

    setError("");
    alert("A reset link has been sent to your email (simulated).");
    setStep(2);
  };

  const handlePasswordReset = (e) => {
    e.preventDefault();
    if (!newPassword) {
      setError("Please enter a new password.");
      return;
    }

    const storedUser = JSON.parse(localStorage.getItem("code254_student"));
    const updatedUser = { ...storedUser, password: newPassword };
    localStorage.setItem("code254_student", JSON.stringify(updatedUser));

    alert("Password updated successfully! Please login.");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {step === 1 && (
          <>
            <h2 style={styles.title}>Forgot Password</h2>
            {error && <p style={styles.error}>{error}</p>}
            <form onSubmit={handleEmailSubmit} style={styles.form}>
              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={styles.input}
              />
              <button type="submit" style={styles.button}>
                Send Reset Link
              </button>
            </form>
          </>
        )}

        {step === 2 && (
          <>
            <h2 style={styles.title}>Reset Password</h2>
            {error && <p style={styles.error}>{error}</p>}
            <form onSubmit={handlePasswordReset} style={styles.form}>
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                style={styles.input}
              />
              <button type="submit" style={styles.button}>
                Update Password
              </button>
            </form>
          </>
        )}

        <p style={styles.bottomText}>
          Remembered your password?{" "}
          <span style={styles.link} onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0c55db 0%, #102770 100%)",
    fontFamily: "'Poppins', sans-serif",
  },
  card: {
    background: "#fff",
    padding: "40px 30px",
    borderRadius: 12,
    boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
    width: "100%",
    maxWidth: 400,
    textAlign: "center",
  },
  title: { marginBottom: 20, color: "#102770" },
  form: { display: "flex", flexDirection: "column", gap: 15 },
  input: {
    padding: 12,
    fontSize: 16,
    borderRadius: 6,
    border: "1px solid #ddd",
    outline: "none",
  },
  button: {
    padding: 12,
    background: "#0c55db",
    color: "#fff",
    fontWeight: 600,
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
  },
  error: { color: "red", marginBottom: 10 },
  bottomText: { marginTop: 15, fontSize: 14, color: "#666" },
  link: {
    color: "#0c55db",
    cursor: "pointer",
    fontWeight: 600,
    textDecoration: "underline",
  },
};

export default ForgotPassword;
;  