import React from 'react';

export function EntityDetailsModal({ word, onClose }) {
  if (!word) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{word.term}</h2>
        <p style={{ color: '#64748b', margin: '4px 0 10px' }}>{word.transcription}</p>
        <p><strong>Перевод:</strong> {word.translation}</p>
        <p><strong>Категория:</strong> {word.category} ({word.level})</p>
        <p><strong>Частотность:</strong> {word.frequency}</p>
        <p style={{ marginTop: 10 }}>{word.definition}</p>
        <p style={{ fontStyle: 'italic', marginTop: 8 }}>“{word.example}”</p>
        <button type="button" className="btn btn-main" style={{ marginTop: 16 }} onClick={onClose}>
          Закрыть
        </button>
      </div>
    </div>
  );
}
