import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { showFormattedDate } from "../utils/index";
import { useLocale } from "../contexts/LocaleContext";

function NoteItem({ id, title, body, createdAt }) {
  const { locale } = useLocale();

  return (
    <div className="note-item">
      <h3 className="note-item__title">
        <Link to={`/notes/${id}`}>{title}</Link>
      </h3>
      <p className="note-item__createdAt">
        {showFormattedDate(createdAt, locale === "id" ? "id-ID" : "en-US")}
      </p>
      <div
        className="note-item__body"
        dangerouslySetInnerHTML={{ __html: body }}
      />
    </div>
  );
}

NoteItem.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
};

export default NoteItem;
