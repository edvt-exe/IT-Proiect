import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Register from './components/Register/Register.jsx';
import Login from './pages/Login/Login.jsx';
import ForgotPassword from './components/ForgotPassword/ForgotPassword.jsx';


function Layout() {
    const location = useLocation();
    const hideFooter = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/forgot-password';
    return (
        <>
            <Header />
            <main className="container">
                <Outlet />
            </main>
            {!hideFooter && <Footer />}
        </>
    );
}

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<h2>Home</h2>} />
                <Route path="/vlogs" element={<h2>Vlogs</h2>} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
            </Route>
        </Routes>

    );
}

export default App
