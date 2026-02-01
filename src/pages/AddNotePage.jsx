import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addNote } from "../utils/network-data";
import { FiCheck } from "react-icons/fi";
import { useAuth } from "../contexts/AuthContext";
import { useLocale } from "../contexts/LocaleContext";

function AddNotePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const { accessToken } = useAuth();
  const { locale } = useLocale();

  function onTitleChange(event) {
    if (event.target.value.length <= 50) {
      setTitle(event.target.value);
    }
  }

  function onBodyInput(event) {
    setBody(event.target.innerHTML);
  }

  async function onSubmitHandler(event) {
    event.preventDefault();
    setLoading(true);

    const response = await addNote({ title, body, accessToken });

    if (response.status === "success") {
      navigate("/");
    } else {
      alert(response.message);
    }

    setLoading(false);
  }

  return (
    <section className="add-new-page">
      <form className="add-new-page__input" onSubmit={onSubmitHandler}>
        <p className="add-new-page__input__title__char-limit">
          {locale === "id" ? "Sisa karakter: " : "Remaining characters: "}
          {50 - title.length}
        </p>
        <input
          className="add-new-page__input__title"
          type="text"
          placeholder={locale === "id" ? "Judul Catatan..." : "Note Title..."}
          value={title}
          onChange={onTitleChange}
          required
        />
        <div
          className="add-new-page__input__body"
          data-placeholder={
            locale === "id" ? "Isi catatan..." : "Note content..."
          }
          contentEditable
          onInput={onBodyInput}
          required
        />
        <div className="add-new-page__action">
          <button
            className="action"
            type="submit"
            title={locale === "id" ? "Simpan" : "Save"}
            disabled={loading}
          >
            <FiCheck />
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddNotePage;
