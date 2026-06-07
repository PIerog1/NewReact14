import { useState } from "react";

function ContactForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [sentData, setSentData] = useState(null);

  // WALIDACJA
  const emailValid = email.includes("@");
  const passwordValid = password.length >= 8;
  const passwordsMatch = password === confirmPassword;

  const formValid = emailValid && passwordValid && passwordsMatch;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formValid) return;

    setSentData({
      email,
      password,
    });

    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {!emailValid && email.length > 0 && (
          <p style={{ color: "red" }}>Email musi zawierać @</p>
        )}

        <br />

        <input
          type="password"
          placeholder="Hasło"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {!passwordValid && password.length > 0 && (
          <p style={{ color: "red" }}>
            Hasło musi mieć minimum 8 znaków
          </p>
        )}

        <br />

        <input
          type="password"
          placeholder="Potwierdź hasło"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        {!passwordsMatch && confirmPassword.length > 0 && (
          <p style={{ color: "red" }}>
            Hasła się nie zgadzają
          </p>
        )}

        <br />

        {formValid && (
          <p style={{ color: "green" }}>OK</p>
        )}

        <button type="submit" disabled={!formValid}>
          Zarejestruj
        </button>
      </form>

      {sentData && (
        <div>
          <h3>Dane po rejestracji:</h3>
          <p>Email: {sentData.email}</p>
        </div>
      )}
    </div>
  );
}

export default ContactForm;