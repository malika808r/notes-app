import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ padding: '1rem', background: '#f4f4f4', marginBottom: '1rem' }}>
      <Link style={{ marginRight: '10px' }} to="/">Главная</Link>
      <Link style={{ marginRight: '10px' }} to="/notes">Заметки</Link>
      <Link to="/about">О проекте</Link>
    </nav>
  );
}