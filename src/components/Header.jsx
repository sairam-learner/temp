import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <Link to="/">IEEE <span>Xplore</span></Link>
        </div>
        <nav className="nav-links">
          <Link to="/">Browse</Link>
          <Link to="/settings">My Settings</Link>
          <Link to="/help">Help</Link>
          <Link to="/institutional">Institutional Sign In</Link>
        </nav>
        <div className="auth-buttons">
          {user ? (
            <>
              <span style={{ alignSelf: 'center', fontSize: '13px' }}>Hi, {user.firstName || 'User'}</span>
              <button onClick={handleLogout} className="btn-outline" style={{ padding: '5px 10px', fontSize: '13px', border: '1px solid #ccc', color: 'white' }}>Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/create-account">Create Account</Link>
              <Link to="/login">Sign In</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
