import React from 'react';

export function EntityCard({ word, isFav, onToggleFav, onOpenDetails }) {
  return (
    <article className={isFav ? 'card card-fav' : 'card'}>
      <div className="thumb">{word.term?.[0]?.toUpperCase() || '?'}</div>
      {/* смотрим если есть термин - слово? и если есть то ставим заглавную букву его в карточку слова */}
      <h3>{word.term}</h3>
      <div>{word.translation}</div>
      <small>{word.category} · частота {word.frequency}</small>
      <div className="row">
        <button type="button" className="btn" onClick={() => onOpenDetails(word)}>
          {/* в событие передаем анонимную функцию, которая возвращает функцию из пропсов компонента - они же передаются в свою очередь в App у нас*/}
          Подробнее
        </button>
        <button
          type="button"
          className={isFav ? 'btn btn-on' : 'btn btn-main'}
          onClick={() => onToggleFav(word.id)}
        >
          {isFav ? 'В избранном' : 'В избранное'}
        </button>
      </div>
    </article>
  );
}
