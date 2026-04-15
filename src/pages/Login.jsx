

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  
  const [form, setForm] = useState({
    userId: "",
    password: ""
  });

  
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  
  const handleLogin = () => {
    fetch("http://localhost:8080/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    })
      .then(res => {
        if (!res.ok) {
          throw new Error("Invalid login");
        }
        return res.json();
      })
      .then(data => {
        console.log("Login success:", data);

        alert("Login successful!");

        
        navigate("/home");
      })
      .catch(err => {
        console.error(err);
        alert("Invalid userId or password");
      });
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Login</h1>

        
        <div style={styles.formGroup}>
          <label style={styles.label}>User ID</label>
          <input
            type="text"
            name="userId"
            value={form.userId}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        
        <div style={styles.formGroup}>
          <label style={styles.label}>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        
        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        
        <button
          style={styles.forgotButton}
          onClick={() => navigate("/forgot-password")}
        >
          Forgot Password?
        </button>

        
        <button
          style={styles.changeButton}
          onClick={() => navigate("/change-password")}
        >
          Change Password?
        </button>
      </div>
    </div>
  );
}



const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fb",
    fontFamily: "'Libre Franklin', Arial, sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "420px",
    background: "#fff",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },

  title: {
    textAlign: "center",
    marginBottom: "24px",
    color: "#243447",
  },

  formGroup: {
    marginBottom: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    color: "#3b4a5a",
    fontSize: "15px",
    fontWeight: 500,
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d5dde7",
    fontSize: "15px",
  },

  button: {
    width: "100%",
    padding: "12px",
    border: "none",
    background: "#4f5d75",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: 600,
    marginBottom: "12px",
  },

  forgotButton: {
    width: "100%",
    padding: "10px",
    border: "none",
    background: "transparent",
    color: "#4f5d75",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 500,
    textDecoration: "underline",
  },

  changeButton: {
    width: "100%",
    padding: "10px",
    border: "none",
    background: "transparent",
    color: "#4f5d75",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 500,
    textDecoration: "underline",
  },
};
