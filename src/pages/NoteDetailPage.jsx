import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
} from "../utils/network-data";
import NoteDetail from "../components/NoteDetail";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../contexts/AuthContext";

function NoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const { accessToken } = useAuth();

  useEffect(() => {
    async function fetchNote() {
      setLoading(true);
      const response = await getNote(id, accessToken);
      if (response.status === "success") {
        setNote(response.data);
      }
      setLoading(false);
    }
    fetchNote();
  }, [id, accessToken]);

  async function onDeleteHandler(noteId) {
    const response = await deleteNote(noteId, accessToken);
    if (response.status === "success") {
      navigate("/");
    }
  }

  async function onToggleArchiveHandler(noteId) {
    if (note.archived) {
      await unarchiveNote(noteId, accessToken);
    } else {
      await archiveNote(noteId, accessToken);
    }
    navigate(-1);
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <NoteDetail
      note={note}
      onDelete={onDeleteHandler}
      onToggleArchive={onToggleArchiveHandler}
    />
  );
}

export default NoteDetailPage;
