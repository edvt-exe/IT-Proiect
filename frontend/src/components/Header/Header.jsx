import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import './Header.css';
import logo from '../../assets/logo.svg';
import { useAuth } from '../../AuthContext.jsx';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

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

      <button className='burger' onClick={() => setOpen(!open)}>
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={open ? 'nav open' : 'nav'} onClick={() => setOpen(false)}>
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
