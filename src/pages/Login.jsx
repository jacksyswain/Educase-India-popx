import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isEmailValid = /\S+@\S+\.\S+/.test(email);
  const isFormValid = isEmailValid && password.length >= 6;

  const handleLogin = () => {
    if (!isFormValid) return;

    const storedUser = JSON.parse(localStorage.getItem("popxUser"));

    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      localStorage.setItem("popxLoggedIn", "true");
      navigate("/account");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <>
      <h1>Signin to your PopX account</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <InputField
        label="Email Address"
        placeholder="Enter email address"
        onChange={(e) => setEmail(e.target.value)}
      />
      <InputField
        label="Password"
        type="password"
        placeholder="Enter password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className={`btn-primary ${!isFormValid ? "btn-disabled" : ""}`}
        disabled={!isFormValid}
        onClick={handleLogin}
      >
        Login
      </button>
    </>
  );
}
