import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useInput from "../hooks/useInput";
import { login } from "../utils/network-data";
import { useAuth } from "../contexts/AuthContext";
import { useLocale } from "../contexts/LocaleContext";

function LoginPage() {
  const [email, onEmailChange] = useInput("");
  const [password, onPasswordChange] = useInput("");
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const { locale } = useLocale();
  const navigate = useNavigate();

  async function onSubmitHandler(event) {
    event.preventDefault();
    setLoading(true);

    const response = await login({ email, password });

    if (response.status === "success") {
      loginUser(response.data.accessToken);
      navigate("/");
    } else {
      alert(response.message);
    }

    setLoading(false);
  }

  return (
    <section className="input-login">
      <h2>{locale === "id" ? "Login" : "Login"}</h2>
      <form onSubmit={onSubmitHandler}>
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
        <button type="submit" disabled={loading}>
          {loading
            ? locale === "id"
              ? "Loading..."
              : "Loading..."
            : locale === "id"
            ? "Login"
            : "Login"}
        </button>
      </form>
      <p style={{ marginTop: "16px", textAlign: "center" }}>
        {locale === "id" ? "Belum punya akun? " : "Don't have an account? "}
        <Link to="/register">
          {locale === "id" ? "Daftar di sini" : "Register here"}
        </Link>
      </p>
    </section>
  );
}

export default LoginPage;
