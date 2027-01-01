import React from 'react';

export function Header({ favCount }) {
  return (
    <header className="header">
      <strong>LexiFlow</strong>
      <span className="fav-badge">Избранное: {favCount}</span>
    </header>
  );
}
