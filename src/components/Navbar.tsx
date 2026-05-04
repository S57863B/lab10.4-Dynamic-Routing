import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--text-main)' }}>
        MyBlog
      </Link>
      <Link to="/blog">Blog</Link>
      
      <div className="nav-right">
        {isAuthenticated ? (
          <>
            <Link to="/admin">Admin</Link>
            <button onClick={logout}>Log Out</button>
          </>
        ) : (
          <Link to="/login">Log In</Link>
        )}
      </div>
    </nav>
  );
};