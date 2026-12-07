import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home/Home.jsx';
import Vlogs from './pages/Vlogs/Vlogs.jsx';
import Login from './pages/Login/Login.jsx';
import Register from './components/Register/Register.jsx';
import ForgotPassword from './components/ForgotPassword/ForgotPassword.jsx';
import ResetPassword from './components/ResetPassword/ResetPassword.jsx';
import Profile from './pages/Profile/Profile.jsx';

function Layout() {
  const location = useLocation();
  const hideFooter = location.pathname === '/' || location.pathname === '/login' || location.pathname === '/register'
    || location.pathname === '/forgot-password' || location.pathname.startsWith('/reset-password');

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
        <Route path='/' element={<Home />} />
        <Route path='/vlogs' element={<Vlogs />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/reset-password/:token' element={<ResetPassword />} />
        <Route path='/profile' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path='/post' element={<Navigate to='/profile' />} />
      </Route>
    </Routes>
  );
}
