import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import RadioGroup from "../components/RadioGroup";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const isEmailValid = /\S+@\S+\.\S+/.test(form.email);
  const isFormValid =
    form.name &&
    form.phone &&
    isEmailValid &&
    form.password.length >= 6;

  const handleRegister = () => {
    if (!isFormValid) return;

    localStorage.setItem("popxUser", JSON.stringify(form));
    localStorage.setItem("popxLoggedIn", "false");
    navigate("/login");
  };

  return (
    <>
      <h1>Create your PopX account</h1>

      <InputField label="Full Name*" onChange={(e) => handleChange("name", e.target.value)} />
      <InputField label="Phone number*" onChange={(e) => handleChange("phone", e.target.value)} />
      <InputField label="Email address*" onChange={(e) => handleChange("email", e.target.value)} />
      <InputField
        label="Password*"
        type="password"
        onChange={(e) => handleChange("password", e.target.value)}
      />
      <InputField label="Company name" onChange={(e) => handleChange("company", e.target.value)} />

      <RadioGroup onChange={(val) => handleChange("agency", val)} />

      <button
        className={`btn-primary ${!isFormValid ? "btn-disabled" : ""}`}
        disabled={!isFormValid}
        onClick={handleRegister}
      >
        Create Account
      </button>
    </>
  );
}
