import { useParams, useNavigate } from 'react-router-dom';

export default function NoteDetail({ notes, deleteNote }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Ищем заметку в массиве, переданном через props
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return <h2>Упс! Заметка с ID {id} не найдена.</h2>;
  }

  // Функция для удаления текущей заметки и возврата к списку
  const handleDelete = () => {
    deleteNote(id);
    navigate('/notes'); 
  };

  return (
    <div style={{ border: '1px solid #444', padding: '20px', borderRadius: '8px', background: '#1f1f1f' }}>
      <h2 style={{ marginTop: 0, color: '#646cff' }}>{note.title}</h2>
      <p style={{ fontSize: '1.1em', whiteSpace: 'pre-wrap' }}>{note.content}</p>
      <p style={{ color: '#888' }}><small>Создано: {note.date}</small></p>
      
      <div style={{ marginTop: '30px', display: 'flex', gap: '10px' }}>
        <button onClick={() => navigate('/notes')}>← Назад</button>
        <button onClick={handleDelete} style={{ background: '#ff4d4f', color: 'white' }}>Удалить</button>
      </div>
    </div>
  );
}