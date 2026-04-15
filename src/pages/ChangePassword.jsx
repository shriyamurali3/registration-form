
import { useState } from "react";

const initialForm = {
  userId: "",
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function ChangePassword() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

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

    setMessage("");
    setIsSuccess(false);
  };

  const validatePassword = (password) => {
    const hasMinLength = password.length >= 8;
    const hasMaxLength = password.length <= 12;
    const hasUppercase = /[A-Z]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    const hasLetter = /[A-Za-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);

    return (
      hasMinLength &&
      hasMaxLength &&
      hasUppercase &&
      hasSpecial &&
      hasLetter &&
      hasNumber
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.userId.trim()) {
      newErrors.userId = "User ID is required.";
    }

    if (!formData.oldPassword.trim()) {
      newErrors.oldPassword = "Old Password is required.";
    }

    if (!formData.newPassword.trim()) {
      newErrors.newPassword = "New Password is required.";
    } else if (!validatePassword(formData.newPassword)) {
      newErrors.newPassword =
        "8-12 chars, include uppercase, number, special character.";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Confirm Password is required.";
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setMessage("Please correct the highlighted fields.");
      setIsSuccess(false);
      return;
    }
   if (formData.oldPassword === formData.newPassword) {
  setMessage("New password cannot be same as old password");
  setIsSuccess(false);
  return;
}
    fetch("http://localhost:8080/users/change-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: formData.userId,
        password: formData.oldPassword,   
        newPassword: formData.newPassword,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.text();
      })
      .then((msg) => {
        setMessage(msg);
        setIsSuccess(true);
        setFormData(initialForm);
        setErrors({});
      })
      .catch(() => {
        setMessage("Invalid userId or old password");
        setIsSuccess(false);
      });
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Change Password</h1>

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
            <label style={styles.label}>Old Password</label>
            <div style={styles.field}>
              <input
                type="password"
                name="oldPassword"
                value={formData.oldPassword}
                onChange={handleChange}
                placeholder="Enter old password"
                style={{
                  ...styles.input,
                  ...(errors.oldPassword ? styles.inputError : {}),
                }}
              />
              {errors.oldPassword && (
                <p style={styles.fieldError}>{errors.oldPassword}</p>
              )}
            </div>
          </div>

          <div style={styles.row}>
            <label style={styles.label}>New Password</label>
            <div style={styles.field}>
              <input
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="Enter new password"
                style={{
                  ...styles.input,
                  ...(errors.newPassword ? styles.inputError : {}),
                }}
              />
              {errors.newPassword ? (
                <p style={styles.fieldError}>{errors.newPassword}</p>
              ) : (
                <p style={styles.helperText}>
                  8-12 chars, include uppercase, number, special character.
                </p>
              )}
            </div>
          </div>

          <div style={styles.row}>
            <label style={styles.label}>Confirm Password</label>
            <div style={styles.field}>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm new password"
                style={{
                  ...styles.input,
                  ...(errors.confirmPassword ? styles.inputError : {}),
                }}
              />
              {errors.confirmPassword && (
                <p style={styles.fieldError}>{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          <div style={styles.buttonWrap}>
            <button type="submit" style={styles.button}>
              Save
            </button>
          </div>

          {message && (
            <p style={isSuccess ? styles.successMessage : styles.errorMessage}>
              {message}
            </p>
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
    border: "none",
    padding: "14px 42px",
    borderRadius: "10px",
    fontSize: "18px",
    cursor: "pointer",
  },
  successMessage: {
    textAlign: "center",
    color: "green",
  },
  errorMessage: {
    textAlign: "center",
    color: "red",
  },
};