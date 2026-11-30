import { useEffect, useState } from 'react';
import './Vlogs.css';
import Background from '../../components/Background/Background.jsx';
import VlogCard from '../../components/VlogCard/VlogCard.jsx';
import VlogPopup from '../../components/VlogPopup/VlogPopup.jsx';
import searchIcon from '../../assets/search.svg';
import { api } from '../../api.js';

export default function Vlogs() {
  const [vlogs, setVlogs] = useState([]);
  const [search, setSearch] = useState('');
  const [active, setActive] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/vlogs')
      .then((data) => setVlogs(data.vlogs))
      .catch((err) => setError(err.message));
  }, []);

  async function openVlog(vlog) {
    const data = await api('/vlogs/' + vlog.id);
    setActive(data.vlog);
    setVlogs(vlogs.map((v) => (v.id === vlog.id ? { ...v, views: data.vlog.views } : v)));
  }

  const shown = vlogs.filter((v) => v.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className='page-container'>
      <Background page='vlogs' />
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
                <VlogCard key={vlog.id} vlog={vlog} onOpen={openVlog} />
              ))}
            </div>
            {shown.length === 0 && <p className='empty'>Nu am gasit niciun vlog.</p>}
          </section>
        </div>
      </div>
      {active && <VlogPopup vlog={active} onClose={() => setActive(null)} />}
    </div>
  );
}
