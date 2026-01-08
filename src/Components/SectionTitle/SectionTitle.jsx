import React from "react";
import "./SectionTitle.scss";

export default function SectionTitle({ title, description }) {
  return (
    <div className="section-title-wrapper">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        {description && <p className="section-subtitle">{description}</p>}
        <div className="header-decoration">
          <div className="decoration-line"></div>
          <div className="decoration-dot"></div>
          <div className="decoration-line"></div>
        </div>
      </div>
    </div>
  );
}
