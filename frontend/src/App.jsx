import { Outlet, Route, Routes } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';


function Layout() {
  return (
    <>
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<h2>Home</h2>} />
        <Route path="/vlogs" element={<h2>Vlogs</h2>} />
        <Route path="/login" element={<h2>Login</h2>} />
        <Route path="/register" element={<h2>Register</h2>} />
      </Route>
    </Routes>

  );
}

export default App
