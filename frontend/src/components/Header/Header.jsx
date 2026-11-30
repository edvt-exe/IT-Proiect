import { Link, NavLink, useNavigate } from 'react-router-dom';
import './Header.css';
import logo from '../../assets/logo.svg';
import { useAuth } from '../../AuthContext.jsx';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className='header'>
      <Link to='/' className='brand-wrapper'>
        <span className='brand-text'>Vlog</span>
        <img className='brand-logo' src={logo} alt='Vlog IT' />
      </Link>

      <nav className='nav'>
        <NavLink to='/vlogs'>Search</NavLink>
        {user ? (
          <>
            <NavLink to='/profile'>Profile</NavLink>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to='/login'>Login</NavLink>
            <NavLink to='/register'>Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
