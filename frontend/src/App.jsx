import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Register from './components/Register/Register.jsx';
import Login from './pages/Login/Login.jsx';
import ForgotPassword from './components/ForgotPassword/ForgotPassword.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Profile from './pages/Profile/Profile.jsx';
import Vlogs from './pages/Vlogs/Vlogs.jsx';
import PostVlog from './pages/PostVlog/PostVlog.jsx';

function Layout() {
    const location = useLocation();
    const hideFooter = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/forgot-password' || location.pathname === '/post'
    return (
        <>
            <Header />
            <main className='container'>
                <Outlet />
            </main>
            {!hideFooter && <Footer />}
        </>
    );
}

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<h2>Home</h2>} />
                <Route path="/vlogs" element={<Vlogs />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/post" element={<ProtectedRoute><PostVlog /></ProtectedRoute>} />
            </Route>
        </Routes>
    );
}
