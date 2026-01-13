import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, googleProvider, db } from "../firebaseConfig";
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const saveUserToFirestore = async (user) => {
    await setDoc(doc(db, "users", user.uid), {
      name: user.displayName || name || "User",
      email: user.email,
      registeredAt: serverTimestamp(),
      lastLogin: serverTimestamp(),
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      await saveUserToFirestore(userCredential.user);

      localStorage.setItem("code254_logged_in", "true");
      localStorage.setItem("code254_user_name", name);
      localStorage.setItem("code254_user_email", email);
      localStorage.setItem("code254_register_time", new Date().toISOString());

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.code === "auth/email-already-in-use"
          ? "This email is already registered."
          : err.message
      );
    }
  };

  const handleGoogleRegister = async () => {
    setError("");
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      await saveUserToFirestore(user);

      localStorage.setItem("code254_logged_in", "true");
      localStorage.setItem("code254_user_name", user.displayName || "User");
      localStorage.setItem("code254_user_email", user.email);
      localStorage.setItem("code254_register_time", new Date().toISOString());

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Google sign-in failed.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <button style={styles.closeButton} onClick={() => navigate("/")}>×</button>
        <h2 style={styles.title}>Student Registration</h2>
        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleRegister} style={styles.form}>
          <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={styles.input} />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} />
          <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} style={styles.input} />
          <button type="submit" style={{ ...styles.button, width: "100%" }}>Register</button>
        </form>

        <div style={styles.orContainer}>
          <span style={styles.orLine}></span>
          <span style={styles.orText}>OR</span>
          <span style={styles.orLine}></span>
        </div>

        <button onClick={handleGoogleRegister} style={{ ...styles.button, marginTop: 15, backgroundColor: "#DB4437", display: "flex", alignItems: "center", justifyContent: "center", width: "100%" }}>
          <span style={{ marginRight: 8 }}>Register with Google</span>
        </button>

        <p style={styles.bottomText}>
          Already have an account? <span style={styles.link} onClick={() => navigate("/login")}>Login</span>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: { minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "linear-gradient(135deg, #0c55db 0%, #102770 100%)", fontFamily: "'Poppins', sans-serif" },
  card: { position: "relative", background: "#fff", padding: "40px 30px", borderRadius: 12, boxShadow: "0 8px 30px rgba(0,0,0,0.15)", width: "100%", maxWidth: 400, textAlign: "center" },
  closeButton: { position: "absolute", top: 10, right: 35, background: "transparent", border: "none", fontSize: 22, cursor: "pointer", fontWeight: 600, color: "#102770" },
  title: { marginBottom: 20, color: "#102770", fontWeight: 600, fontSize: 24 },
  form: { display: "flex", flexDirection: "column", gap: 15 },
  input: { padding: 12, fontSize: 16, borderRadius: 8, border: "1px solid #ddd", outline: "none" },
  button: { padding: 12, background: "#0c55db", color: "#fff", fontWeight: 600, borderRadius: 8, border: "none", cursor: "pointer", fontSize: 16 },
  error: { color: "red", marginBottom: 10 },
  bottomText: { marginTop: 20, fontSize: 14, color: "#666" },
  link: { color: "#0c55db", cursor: "pointer", fontWeight: 600, textDecoration: "underline" },
  orContainer: { display: "flex", alignItems: "center", margin: "15px 0" },
  orLine: { flex: 1, height: 1, backgroundColor: "#ddd" },
  orText: { margin: "0 10px", fontWeight: 600, fontSize: 14, color: "#666" },
};

export default Register;
