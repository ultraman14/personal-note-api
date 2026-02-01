import React from "react";
import { Link } from "react-router-dom";
import { useLocale } from "../contexts/LocaleContext";

function NotFoundPage() {
  const { locale } = useLocale();

  return (
    <section style={{ textAlign: "center", padding: "50px 0" }}>
      <h1>404</h1>
      <p>{locale === "id" ? "Halaman tidak ditemukan" : "Page not found"}</p>
      <p>
        <Link to="/">
          {locale === "id" ? "Kembali ke Beranda" : "Back to Home"}
        </Link>
      </p>
    </section>
  );
}

export default NotFoundPage;
