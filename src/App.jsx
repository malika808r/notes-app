import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Notes from './Notes';
import NoteDetail from './NoteDetail';
import { notes as initialNotes } from './data';

// Простые компоненты
const Home = () => (
  <div>
    <h1>Главная страница</h1>
    <p>Это ваше персональное приложение для хранения идей и заметок.</p>
  </div>
);

const About = () => (
  <div>
    <h1>О проекте</h1>
    <p>Приложение с функционалом добавления и удаления заметок.</p>
  </div>
);

const NotFound = () => (
  <div style={{ textAlign: 'center', marginTop: '50px' }}>
    <h1>404</h1>
    <p>Страница не найдена!</p>
  </div>
);

function App() {
  // 1. Создаем состояние. Пытаемся взять данные из localStorage, если там пусто — берем из data.js
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('my-notes');
    return savedNotes ? JSON.parse(savedNotes) : initialNotes;
  });

  // 2. Следим за изменениями notes и сохраняем их в localStorage
  useEffect(() => {
    localStorage.setItem('my-notes', JSON.stringify(notes));
  }, [notes]);

  // Функция добавления заметки
  const addNote = (title, content) => {
    const newNote = {
      id: Date.now().toString(), // Генерируем уникальный ID на основе времени
      title,
      content,
      date: new Date().toISOString().split('T')[0] // Текущая дата
    };
    setNotes([...notes, newNote]); // Добавляем новую заметку в конец массива
  };

  // Функция удаления заметки
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Передаем состояние и функции через props */}
          <Route path="/notes" element={<Notes notes={notes} addNote={addNote} deleteNote={deleteNote} />} />
          <Route path="/notes/:id" element={<NoteDetail notes={notes} deleteNote={deleteNote} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;