import { useState } from 'react';
import { Link } from 'react-router-dom';

// Теперь компонент принимает props из App.jsx
export default function Notes({ notes, addNote, deleteNote }) {
  // Локальные состояния для полей ввода
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault(); // Предотвращаем перезагрузку страницы
    if (!title.trim() || !content.trim()) return; // Проверка на пустые поля
    
    addNote(title, content); // Вызываем функцию из App.jsx
    setTitle(''); // Очищаем поля формы
    setContent('');
  };

  return (
    <div>
      <h1>Ваши заметки</h1>
      
      {/* Форма добавления */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', padding: '20px', background: '#2a2a2a', borderRadius: '8px' }}>
        <h3 style={{ marginTop: 0 }}>Добавить новую заметку</h3>
        <input 
          type="text" 
          placeholder="Название заметки" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          style={{ display: 'block', width: '95%', marginBottom: '10px', padding: '10px', borderRadius: '4px', border: 'none' }}
        />
        <textarea 
          placeholder="Текст заметки..." 
          value={content} 
          onChange={(e) => setContent(e.target.value)} 
          style={{ display: 'block', width: '95%', marginBottom: '10px', padding: '10px', borderRadius: '4px', border: 'none', minHeight: '80px' }}
        />
        <button type="submit" style={{ background: '#646cff', color: 'white' }}>+ Создать</button>
      </form>

      {/* Список заметок */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {notes.length === 0 ? <p>У вас пока нет заметок.</p> : null}
        {notes.map((note) => (
          <li key={note.id} style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#1f1f1f', padding: '15px', borderRadius: '8px' }}>
            <Link to={`/notes/${note.id}`} style={{ fontSize: '1.2em' }}>{note.title}</Link>
            <button 
              onClick={() => deleteNote(note.id)} 
              style={{ background: '#ff4d4f', color: 'white', padding: '5px 10px', fontSize: '0.9em' }}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

