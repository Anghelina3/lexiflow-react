import React from 'react';
import { EntityCard } from './EntityCard';

export function EntityList({ words, favIds, onToggleFav, onOpenDetails }) {
  return (
    <section className="grid">
      {words.map((w) => (
        //собираем список карточке в массив реакт элементов 
        <EntityCard
          key={w.id}
          word={w}
          isFav={favIds.includes(w.id)}
          onToggleFav={onToggleFav}
          onOpenDetails={onOpenDetails}
        />
      ))}
    </section>
  );
}
