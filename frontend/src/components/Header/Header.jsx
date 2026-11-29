import { Link, NavLink } from 'react-router-dom'
import "./Header.css"
import logo from '../../assets/logo.svg'

export default function Header() {
    return (
        <header className="header">
            <Link to="/" className="brand-wrapper">
                <span className="brand-text">Vlog</span>
                <img className="brand-logo" src={logo} alt="Vlog IT" />
            </Link>

            <nav className="nav">
                <NavLink to="/vlogs">Search</NavLink>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/register">Register</NavLink>
            </nav>
        </header>
    );
}
