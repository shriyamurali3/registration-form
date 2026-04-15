
import { useState } from "react";

export default function ForgotPassword() {
  const [formData, setFormData] = useState({
    userId: "",
    question1: "",
    answer1: "",
    question2: "",
    answer2: "",
  });

  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState(""); 

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setErrorMessage("");
    setShowPassword(false);

    
    if (name === "userId" && value.length === 6) {
      fetch("http://localhost:8080/users/get-questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId: value }),
      })
        .then((res) => {
          if (!res.ok) throw new Error();
          return res.json();
        })
        .then((data) => {
          setFormData((prev) => ({
            ...prev,
            question1: data[0],
            question2: data[1],
          }));
        })
        .catch(() => {
          setErrorMessage("User not found");
          setFormData((prev) => ({
            ...prev,
            question1: "",
            question2: "",
          }));
        });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:8080/users/verify-answers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.text();
      })
      .then((data) => {
        setPassword(data); 
        setShowPassword(true);
        setErrorMessage("");
      })
      .catch(() => {
        setShowPassword(false);
        setErrorMessage("Your inputs are wrong. Please check again.");
      });
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Forgot Password</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <label style={styles.label}>User ID</label>
            <div style={styles.field}>
              <input
                type="text"
                name="userId"
                value={formData.userId}
                onChange={handleChange}
                placeholder="Enter user ID"
                style={{
                  ...styles.input,
                  ...(errors.userId ? styles.inputError : {}),
                }}
              />
              {errors.userId && <p style={styles.fieldError}>{errors.userId}</p>}
            </div>
          </div>

          <div style={styles.row}>
            <label style={styles.label}>Question 1</label>
            <div style={styles.field}>
              <input
                type="text"
                name="question1"
                value={formData.question1}
                readOnly
                placeholder="Question will appear after valid User ID"
                style={styles.input}
              />
              <p style={styles.helperText}>
                This question is shown from the user registration details.
              </p>
            </div>
          </div>

          <div style={styles.row}>
            <label style={styles.label}>Answer 1</label>
            <div style={styles.field}>
              <input
                type="text"
                name="answer1"
                value={formData.answer1}
                onChange={handleChange}
                placeholder="Enter answer 1"
                style={{
                  ...styles.input,
                  ...(errors.answer1 ? styles.inputError : {}),
                }}
              />
              {errors.answer1 && <p style={styles.fieldError}>{errors.answer1}</p>}
            </div>
          </div>

          <div style={styles.row}>
            <label style={styles.label}>Question 2</label>
            <div style={styles.field}>
              <input
                type="text"
                name="question2"
                value={formData.question2}
                readOnly
                placeholder="Question will appear after valid User ID"
                style={styles.input}
              />
              <p style={styles.helperText}>
                This question is shown from the user registration details.
              </p>
            </div>
          </div>

          <div style={styles.row}>
            <label style={styles.label}>Answer 2</label>
            <div style={styles.field}>
              <input
                type="text"
                name="answer2"
                value={formData.answer2}
                onChange={handleChange}
                placeholder="Enter answer 2"
                style={{
                  ...styles.input,
                  ...(errors.answer2 ? styles.inputError : {}),
                }}
              />
              {errors.answer2 && <p style={styles.fieldError}>{errors.answer2}</p>}
            </div>
          </div>

          <div style={styles.buttonWrap}>
            <button type="submit" style={styles.button}>
              Submit
            </button>
          </div>

          {errorMessage && <p style={styles.error}>{errorMessage}</p>}

          {showPassword && (
            <div style={styles.passwordBox}>
              <p style={styles.passwordLabel}>Your password is</p>
              <div style={styles.passwordValue}>{password}</div> 
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f7fb",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "32px 16px",
    fontFamily: "'Libre Franklin', Arial, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "920px",
    background: "#ffffff",
    borderRadius: "18px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
    padding: "36px",
    border: "1px solid #e7edf4",
  },
  title: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "30px",
    fontWeight: 600,
    color: "#243447",
    textDecoration: "underline",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "240px 1fr",
    gap: "16px",
    alignItems: "start",
  },
  label: {
    fontSize: "18px",
    fontWeight: 500,
    color: "#3b4a5a",
    paddingTop: "10px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #d5dde7",
    borderRadius: "10px",
    fontSize: "15px",
    outline: "none",
    backgroundColor: "#fbfcfe",
    color: "#243447",
  },
  inputError: {
    border: "1px solid #dc2626",
    backgroundColor: "#fef2f2",
  },
  helperText: {
    fontSize: "13px",
    color: "#7a8794",
  },
  fieldError: {
    fontSize: "13px",
    color: "#dc2626",
  },
  buttonWrap: {
    display: "flex",
    justifyContent: "center",
    marginTop: "14px",
  },
  button: {
    background: "#4f5d75",
    color: "white",
    padding: "14px 42px",
    borderRadius: "10px",
    border: "none",
    fontSize: "18px",
    cursor: "pointer",
  },
  error: {
    textAlign: "center",
    color: "#d14343",
  },
  passwordBox: {
    marginTop: "10px",
    padding: "18px",
    border: "1px solid #cfe5d4",
    borderRadius: "12px",
    background: "#f3fbf5",
    textAlign: "center",
  },
  passwordLabel: {
    fontSize: "15px",
  },
  passwordValue: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#15803d",
  },
};