import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const initialForm = {
  userId: "",
  username: "",
  dob: "",
  password: "",
  question1: "",
  answer1: "",
  question2: "",
  answer2: "",
 passwordChangeDate:  new Date().toISOString().split("T")[0],
};

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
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

  const validateForm = () => {
    const newErrors = {};

    if (!/^\d{6}$/.test(form.userId)) {
      newErrors.userId = "User ID must be a unique 6-digit number.";
    }

    if (!form.username.trim()) {
      newErrors.username = "Username is required.";
    }

    if (!form.dob) {
      newErrors.dob = "Date of birth is required.";
    }

    if (!validatePassword(form.password)) {
      newErrors.password =
        "Password must be 8-12 characters and include letters, numbers, 1 capital letter, and 1 special character.";
    }

    if (!form.question1.trim()) {
      newErrors.question1 = "Question 1 is required.";
    }

    if (!form.answer1.trim()) {
      newErrors.answer1 = "Answer 1 is required.";
    }

    if (!form.question2.trim()) {
      newErrors.question2 = "Question 2 is required.";
    }

    if (!form.answer2.trim()) {
      newErrors.answer2 = "Answer 2 is required.";
    }

    if (form.question1 && form.question2 && form.question1 === form.question2) {
      newErrors.question2 = "Question 2 must be different from Question 1.";
    }

    if (!form.passwordChangeDate) {
      newErrors.passwordChangeDate = "Password change date is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  setSubmitted(false);

  if (!validateForm()) return;

  fetch("http://localhost:8080/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(form)
  })
    .then(res => {
      if (!res.ok) {
        throw new Error("Failed to register",res);
      }
      return res.json();
    })
    .then(data => {
      console.log("Saved to DB:", data);
      setSubmitted(true);

      setTimeout(() => {
        navigate("/login");
      }, 800);
    })
    .catch(err => {
      console.error(err);
      alert("Registration failed!");
    });
};
  

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>User Registration</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <FormRow
            label="User ID"
            required
            tooltip="Must be a unique 6-digit number."
          >
            <input
              type="text"
              name="userId"
              value={form.userId}
              onChange={handleChange}
              maxLength={6}
              placeholder="Enter 6-digit number"
              style={styles.input}
            />
            {errors.userId && <p style={styles.error}>{errors.userId}</p>}
          </FormRow>

          <FormRow label="Username" required>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              style={styles.input}
            />
            {errors.username && <p style={styles.error}>{errors.username}</p>}
          </FormRow>

          <FormRow label="DOB" required>
            <input
              type="date"
              name="dob"
              id="date"
              
              value={form.dob}
              onChange={handleChange}
              style={styles.input}
            />
            {errors.dob && <p style={styles.error}>{errors.dob}</p>}
          </FormRow>

          <FormRow
            label="Password"
            required
            tooltip="8-12 characters, must include letters, numbers, 1 uppercase letter, and 1 special character."
          >
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              style={styles.input}
            />
            {errors.password && <p style={styles.error}>{errors.password}</p>}
          </FormRow>

          <FormRow label="Question 1" required>
           <select
           name="question1"
           value={form.question1}
           onChange={handleChange}
           style={styles.input}
           >
            <option value="">Select a question</option>
            <option value="What is your nickname?">What is your nickname?</option>
            <option value="What is your first school name?">What is your first school name?</option>
</select>
            {errors.question1 && <p style={styles.error}>{errors.question1}</p>}
          </FormRow>

          <div style={styles.exampleText}>
            Ex: What is your Nickname / What is your First School Name
          </div>

          <FormRow label="Answer 1" required>
            <input
              type="text"
              name="answer1"
              value={form.answer1}
              onChange={handleChange}
              placeholder="Enter answer 1"
              style={styles.input}
            />
            {errors.answer1 && <p style={styles.error}>{errors.answer1}</p>}
          </FormRow>

          <FormRow label="Question 2" required>
            <select
              
              name="question2"
              value={form.question2}
              onChange={handleChange}
              placeholder="Enter question 2"
              style={styles.input}
            ><option value="">Select a question</option>
            <option value="What is your Place of Birth?">What is your Place of Birth?</option>
            <option value="What is your Mother's Surname?">What is your Mother's Surname?</option>
</select>
            {errors.question2 && <p style={styles.error}>{errors.question2}</p>}
          </FormRow>

          <div style={styles.exampleText}>
            Ex: What is your Place of Birth / What is your Mother&apos;s Surname
          </div>

          <FormRow label="Answer 2" required>
            <input
              type="text"
              name="answer2"
              value={form.answer2}
              onChange={handleChange}
              placeholder="Enter answer 2"
              style={styles.input}
            />
            {errors.answer2 && <p style={styles.error}>{errors.answer2}</p>}
          </FormRow>


          <FormRow label="Password Change Date" required>
  <input
    type="text"
    value={form.passwordChangeDate}
    readOnly
    style={{
      ...styles.input,
      backgroundColor: "#e9ecef",
      cursor: "not-allowed"
    }}
  />
  {errors.passwordChangeDate && (
    <p style={styles.error}>{errors.passwordChangeDate}</p>
  )}
</FormRow>

          
          <div style={styles.buttonWrap}>
            <button type="submit" style={styles.button}>
              Save
            </button>
          </div>

          {submitted && (
            <p style={styles.success}>Registration form submitted successfully.</p>
          )}
        </form>
      </div>
    </div>
  );
}

function FormRow({ label, children, required = false, tooltip }) {
  return (
    <div style={styles.row}>
      <label style={styles.label}>
        <span>
          {label}
          {required && <span style={styles.required}> *</span>}
        </span>

        {tooltip && (
          <span className="tooltip-wrapper">
            <span style={styles.infoIcon}>?</span>
            <span className="tooltip-box">{tooltip}</span>
          </span>
        )}
      </label>

      <div style={styles.field}>{children}</div>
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
    letterSpacing: "0.2px",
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
    display: "flex",
    alignItems: "center",
    gap: "10px",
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
    boxSizing: "border-box",
    backgroundColor: "#fbfcfe",
    color: "#243447",
    fontFamily: "'Libre Franklin', Arial, sans-serif",
    appearance: "auto",
  WebkitAppearance: "auto",
  colorScheme: "light",
  },
  exampleText: {
    marginLeft: "256px",
    marginTop: "-8px",
    fontSize: "13px",
    color: "#7a8794",
    lineHeight: 1.5,
  },
  error: {
    margin: 0,
    fontSize: "13px",
    color: "#d14343",
    fontWeight: 500,
  },
  success: {
    textAlign: "center",
    marginTop: "10px",
    color: "#15803d",
    fontWeight: 600,
    fontSize: "14px",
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
    fontWeight: 600,
    cursor: "pointer",
    textTransform: "uppercase",
    fontFamily: "'Libre Franklin', Arial, sans-serif",
    boxShadow: "0 6px 16px rgba(79, 93, 117, 0.18)",
  },
  required: {
    color: "#dc2626",
  },
  infoIcon: {
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    background: "#e8eef5",
    color: "#55657a",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: 700,
    lineHeight: 1,
  },
};