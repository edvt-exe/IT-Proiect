import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Vlogs.css';
import Background from '../../components/Background/Background.jsx';
import VlogCard from '../../components/VlogCard/VlogCard.jsx';
import VlogPopup from '../../components/VlogPopup/VlogPopup.jsx';
import searchIcon from '../../assets/search.svg';
import { api } from '../../api.js';
import { useAuth } from '../../AuthContext.jsx';

export default function Vlogs() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [vlogs, setVlogs] = useState([]);
  const [top, setTop] = useState([]);
  const [search, setSearch] = useState('');
  const [active, setActive] = useState(null);
  const [error, setError] = useState('');

  // incarca vlogurile cand se deschide pagina sau se schimba userul
  useEffect(() => {
    api('/vlogs')
      .then((data) => setVlogs(data.vlogs))
      .catch((err) => setError(err.message));
  }, [user]);

  // incarca cele mai apreciate vloguri
  function loadTop() {
    api('/vlogs/top')
      .then((data) => setTop(data.vlogs))
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadTop();
  }, [user]);

  // deschide un vlog (backendul ii creste si numarul de views)
  async function openVlog(vlog) {
    const data = await api('/vlogs/' + vlog.id);
    setActive(data.vlog);
    setVlogs(vlogs.map((v) => (v.id === vlog.id ? { ...v, views: data.vlog.views } : v)));
  }

  // like sau unlike; daca nu esti logat, te trimite la login
  async function handleLike(vlog) {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const data = await api('/vlogs/' + vlog.id + '/like', 'POST');
      setVlogs(vlogs.map((v) => (v.id === vlog.id ? { ...v, liked: data.liked, likes: data.likes } : v)));
      loadTop();
    } catch (err) {
      setError(err.message);
    }
  }

  // cautarea de sus filtreaza dupa titlu
  const shown = vlogs.filter((v) => v.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className='page-container'>
      <Background items={['turtle', 'stick']} page='vlogs' />

      <div className='vlogs-wrapper'>
        <div className='search-wrapper'>
          <input placeholder='Search' value={search} onChange={(e) => setSearch(e.target.value)} />
          <img src={searchIcon} alt='' />
        </div>

        <div className='layout-wrapper'>
          <section className='panel-container panel-main'>
            <h1 className='panel-title'>VLOGURI IT</h1>

            {error && <p className='error'>{error}</p>}

            <div className='cards-wrapper'>
              {shown.map((vlog) => (
                <VlogCard key={vlog.id} vlog={vlog} onOpen={openVlog} onLike={handleLike} />
              ))}
            </div>
            {shown.length === 0 && <p className='empty'>No vlogs found.</p>}
          </section>

          <aside className='panel-container panel-top'>
            <h2 className='panel-title'>MOST LIKED</h2>
            <div className='cards-wrapper one'>
              {top.map((vlog) => (
                <VlogCard key={vlog.id} vlog={vlog} onOpen={openVlog} onLike={handleLike} />
              ))}
            </div>
          </aside>
        </div>
      </div>

      {active && <VlogPopup vlog={active} onClose={() => setActive(null)} />}
    </div>
  );
}
