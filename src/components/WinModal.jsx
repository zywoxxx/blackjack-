// src/components/WinModal.jsx
import React from "react";
import "./WinModal.css";

export default function WinModal({ open, title, message, image, onClose, onExit }) {
  if (!open) return null;
  return (
    <div className="winmodal-overlay">
      <div className="winmodal-card neon">
        <div className="winmodal-header">
          <h2>{title}</h2>
          <button className="winmodal-exit" onClick={onExit}>Salir</button>
        </div>

        <div className="winmodal-body">
          {image && <img src={image} alt="win" className="winmodal-image" />}
          <p className="winmodal-message">{message}</p>
        </div>

        <div className="winmodal-actions">
          <button className="btn neon-btn" onClick={onClose}>Continuar</button>
        </div>
      </div>
    </div>
  );
}
