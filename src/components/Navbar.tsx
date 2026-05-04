import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc', display: 'flex', gap: '1rem' }}>
      <Link to="/">Home</Link>
      <Link to="/blog">Blog</Link>
      
      {isAuthenticated ? (
        <>
          <Link to="/admin">Admin</Link>
          <button onClick={logout} style={{ marginLeft: 'auto' }}>Log Out</button>
        </>
      ) : (
        <Link to="/login" style={{ marginLeft: 'auto' }}>Log In</Link>
      )}
    </nav>
  );
};