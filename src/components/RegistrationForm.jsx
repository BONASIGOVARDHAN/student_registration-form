import React, { useState } from "react";

function RegistrationForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [fullNameError, setFullNameError] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const handleBlurFullName = () => {
    if (!fullName.trim()) {
      setFullNameError("Full name is required");
    } else {
      setFullNameError("");
    }
  };

  const isFormValid =
    fullName.trim() !== "" &&
    email.trim() !== "" &&
    studentId.trim() !== "" &&
    agreed &&
    !fullNameError;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      setSubmittedName(fullName);
      // reset form
      setFullName("");
      setEmail("");
      setStudentId("");
      setAgreed(false);
      setFullNameError("");
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div>
          <label>Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            onBlur={handleBlurFullName}
            data-testid="full-name"
          />
          {fullNameError && (
            <span data-testid="error-full-name" className="error">
              {fullNameError}
            </span>
          )}
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            data-testid="email"
          />
        </div>

        <div>
          <label>Student ID</label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            data-testid="student-id"
          />
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              data-testid="agree"
            />{" "}
            I agree to terms and conditions
          </label>
        </div>

        <button
          type="submit"
          disabled={!isFormValid}
          data-testid="submit-btn"
        >
          Submit
        </button>
      </form>

      {submittedName && (
        <p data-testid="confirmation">
          Thanks, {submittedName}!
        </p>
      )}
    </div>
  );
}

export default RegistrationForm;
