import React, { useState } from 'react';
import { INITIAL_WORDS } from './data/words';
import { Header } from './components/Header';
import { EntityList } from './components/EntityList';
import { EntityDetailsModal } from './components/EntityDetailsModal';

export default function App() {
  const [favIds, setFavIds] = useState([]);
  const [selectedWord, setSelectedWord] = useState(null);

  const handleToggleFav = (id) => {
    setFavIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    //если уже есть в фаворитах то создаем новый массив без этого id , а если нет то добавляем В конец
  };

  return (
    <div>
      <Header favCount={favIds.length} />
      <main className="wrap">
        <h1>Каталог слов</h1>
        <EntityList
          words={INITIAL_WORDS}
          favIds={favIds}
          onToggleFav={handleToggleFav}
          onOpenDetails={setSelectedWord}
        />
      </main>
      <EntityDetailsModal word={selectedWord} onClose={() => setSelectedWord(null)} />
    </div>
  );
}
