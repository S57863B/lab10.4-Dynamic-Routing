import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate('/admin'); 
  };

  return (
    <div className="container">
      <h1>Log In</h1>
      <p>Log in to access the admin dashboard.</p>
      <button onClick={handleLogin}>Log In Now</button>
    </div>
  );
};