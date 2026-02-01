import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getArchivedNotes } from "../utils/network-data";
import NoteList from "../components/NoteList";
import SearchBar from "../components/SearchBar";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../contexts/AuthContext";
import { useLocale } from "../contexts/LocaleContext";

function ArchivePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [loading, setLoading] = useState(true);
  const { accessToken } = useAuth();
  const { locale } = useLocale();

  useEffect(() => {
    async function fetchNotes() {
      setLoading(true);
      const response = await getArchivedNotes(accessToken);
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
    <section className="archive-page">
      <h2>{locale === "id" ? "Catatan Arsip" : "Archived Notes"}</h2>
      <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
      {loading ? (
        <LoadingSpinner />
      ) : filteredNotes.length === 0 ? (
        <div className="notes-list-empty">
          <p>{locale === "id" ? "Arsip kosong" : "No archived notes"}</p>
        </div>
      ) : (
        <NoteList notes={filteredNotes} />
      )}
    </section>
  );
}

export default ArchivePage;
