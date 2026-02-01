import React from "react";
import PropTypes from "prop-types";
import { showFormattedDate } from "../utils";
import { FiTrash2, FiArchive, FiCornerUpLeft } from "react-icons/fi";
import { useLocale } from "../contexts/LocaleContext";

function NoteDetail({ note, onDelete, onToggleArchive }) {
  const { locale } = useLocale();

  if (!note) {
    return (
      <section className="detail-page">
        <h2 style={{ textAlign: "center" }}>
          {locale === "id" ? "Catatan tidak ditemukan" : "Note not found"}
        </h2>
      </section>
    );
  }

  const { id, title, createdAt, body, archived } = note;
  const archiveTitle = archived
    ? locale === "id"
      ? "Aktifkan"
      : "Unarchive"
    : locale === "id"
    ? "Arsipkan"
    : "Archive";
  const deleteTitle = locale === "id" ? "Hapus" : "Delete";

  return (
    <section className="detail-page">
      <h3 className="detail-page__title">{title}</h3>
      <p className="detail-page__createdAt">
        {showFormattedDate(createdAt, locale === "id" ? "id-ID" : "en-US")}
      </p>
      <div
        className="detail-page__body"
        dangerouslySetInnerHTML={{ __html: body }}
      />

      <div className="detail-page__action">
        <button
          className="action"
          title={archiveTitle}
          onClick={() => onToggleArchive(id)}
        >
          {archived ? <FiCornerUpLeft /> : <FiArchive />}
        </button>
        <button
          className="action"
          title={deleteTitle}
          onClick={() => onDelete(id)}
        >
          <FiTrash2 />
        </button>
      </div>
    </section>
  );
}

NoteDetail.propTypes = {
  note: PropTypes.object,
  onDelete: PropTypes.func.isRequired,
  onToggleArchive: PropTypes.func.isRequired,
};

export default NoteDetail;
