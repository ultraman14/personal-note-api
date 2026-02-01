import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useInput from "../hooks/useInput";
import { register } from "../utils/network-data";
import { useLocale } from "../contexts/LocaleContext";

function RegisterPage() {
  const [name, onNameChange] = useInput("");
  const [email, onEmailChange] = useInput("");
  const [password, onPasswordChange] = useInput("");
  const [confirmPassword, onConfirmPasswordChange] = useInput("");
  const [loading, setLoading] = useState(false);
  const { locale } = useLocale();
  const navigate = useNavigate();

  async function onSubmitHandler(event) {
    event.preventDefault();

    if (password !== confirmPassword) {
      alert(
        locale === "id" ? "Password tidak sama!" : "Passwords do not match!"
      );
      return;
    }

    setLoading(true);
    const response = await register({ name, email, password });

    if (response.status === "success") {
      alert(
        locale === "id"
          ? "Registrasi berhasil! Silakan login."
          : "Registration successful! Please login."
      );
      navigate("/login");
    } else {
      alert(response.message);
    }

    setLoading(false);
  }

  return (
    <section className="input-register">
      <h2>{locale === "id" ? "Registrasi" : "Register"}</h2>
      <form onSubmit={onSubmitHandler}>
        <label htmlFor="name">{locale === "id" ? "Nama" : "Name"}</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={onNameChange}
          required
        />
        <label htmlFor="email">{locale === "id" ? "Email" : "Email"}</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={onEmailChange}
          required
        />
        <label htmlFor="password">
          {locale === "id" ? "Password" : "Password"}
        </label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={onPasswordChange}
          required
        />
        <label htmlFor="confirmPassword">
          {locale === "id" ? "Konfirmasi Password" : "Confirm Password"}
        </label>
        <input
          type="password"
          id="confirmPassword"
          value={confirmPassword}
          onChange={onConfirmPasswordChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading
            ? locale === "id"
              ? "Loading..."
              : "Loading..."
            : locale === "id"
            ? "Daftar"
            : "Register"}
        </button>
      </form>
      <p style={{ marginTop: "16px", textAlign: "center" }}>
        {locale === "id" ? "Sudah punya akun? " : "Already have an account? "}
        <Link to="/login">
          {locale === "id" ? "Login di sini" : "Login here"}
        </Link>
      </p>
    </section>
  );
}

export default RegisterPage;
