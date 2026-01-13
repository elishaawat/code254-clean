import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, googleProvider, db } from "../../firebaseConfig";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const updateLastLogin = async (user) => {
    await setDoc(
      doc(db, "users", user.uid),
      { lastLogin: serverTimestamp() },
      { merge: true }
    );
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      await updateLastLogin(user);

      localStorage.setItem("code254_logged_in", "true");
      localStorage.setItem("code254_user_name", user.displayName || "User");
      localStorage.setItem("code254_user_email", user.email);
      localStorage.setItem("code254_last_login_time", new Date().toISOString());

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Invalid email or password.");
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // If new user, add to Firestore
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, "users", user.uid), {
          name: user.displayName || "User",
          email: user.email,
          registeredAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
        });
      } else {
        await updateLastLogin(user);
      }

      localStorage.setItem("code254_logged_in", "true");
      localStorage.setItem("code254_user_name", user.displayName || "User");
      localStorage.setItem("code254_user_email", user.email);
      localStorage.setItem("code254_last_login_time", new Date().toISOString());

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Google sign-in failed.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <button style={styles.closeButton} onClick={() => navigate("/")}>
          ×
        </button>
        <h2 style={styles.title}>Student Login</h2>
        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={{ ...styles.button, width: "100%" }}>
            Login
          </button>
        </form>

        <div style={styles.orContainer}>
          <span style={styles.orLine}></span>
          <span style={styles.orText}>OR</span>
          <span style={styles.orLine}></span>
        </div>

        <button
          onClick={handleGoogleLogin}
          style={{
            ...styles.button,
            backgroundColor: "#DB4437",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
          }}
        >
          Login with Google
        </button>

        <p style={styles.bottomText}>
          Don't have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/register")}>
            Register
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
    position: "relative",
    background: "#fff",
    padding: "40px 30px",
    borderRadius: 12,
    boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
    width: "100%",
    maxWidth: 400,
    textAlign: "center",
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 35,
    background: "transparent",
    border: "none",
    fontSize: 22,
    cursor: "pointer",
    fontWeight: 600,
    color: "#102770",
  },
  title: { marginBottom: 20, color: "#102770", fontWeight: 600, fontSize: 24 },
  form: { display: "flex", flexDirection: "column", gap: 15 },
  input: {
    padding: 12,
    fontSize: 16,
    borderRadius: 8,
    border: "1px solid #ddd",
    outline: "none",
  },
  button: {
    padding: 12,
    background: "#0c55db",
    color: "#fff",
    fontWeight: 600,
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontSize: 16,
  },
  error: { color: "red", marginBottom: 10 },
  bottomText: { marginTop: 20, fontSize: 14, color: "#666" },
  link: {
    color: "#0c55db",
    cursor: "pointer",
    fontWeight: 600,
    textDecoration: "underline",
  },
  orContainer: { display: "flex", alignItems: "center", margin: "15px 0" },
  orLine: { flex: 1, height: 1, backgroundColor: "#ddd" },
  orText: { margin: "0 10px", fontWeight: 600, fontSize: 14, color: "#666" },
};

export default Login;
