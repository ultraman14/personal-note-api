import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getActiveNotes } from "../utils/network-data";
import NoteList from "../components/NoteList";
import SearchBar from "../components/SearchBar";
import LoadingSpinner from "../components/LoadingSpinner";
import { FiPlus } from "react-icons/fi";
import { useAuth } from "../contexts/AuthContext";
import { useLocale } from "../contexts/LocaleContext";

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [loading, setLoading] = useState(true);
  const { accessToken } = useAuth();
  const { locale } = useLocale();

  useEffect(() => {
    async function fetchNotes() {
      setLoading(true);
      const response = await getActiveNotes(accessToken);
      if (response.status === "success") {
        setNotes(response.data);
      }
      setLoading(false);
    }
    fetchNotes();
  }, [accessToken]);

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  useEffect(() => {
    setSearchParams(keyword ? { keyword } : {});
  }, [keyword, setSearchParams]);

  function onKeywordChangeHandler(newKeyword) {
    setKeyword(newKeyword);
  }

  return (
    <section className="homepage">
      <h2>{locale === "id" ? "Catatan Aktif" : "Active Notes"}</h2>
      <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
      {loading ? (
        <LoadingSpinner />
      ) : filteredNotes.length === 0 ? (
        <div className="notes-list-empty">
          <p>{locale === "id" ? "Tidak ada catatan" : "No notes"}</p>
        </div>
      ) : (
        <NoteList notes={filteredNotes} />
      )}

      <div className="homepage__action">
        <Link
          to="/notes/new"
          className="action"
          title={locale === "id" ? "Tambah" : "Add"}
        >
          <FiPlus />
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
