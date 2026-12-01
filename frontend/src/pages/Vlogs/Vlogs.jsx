import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Vlogs.css';
import Background from '../../components/Background/Background.jsx';
import VlogCard from '../../components/VlogCard/VlogCard.jsx';
import VlogPopup from '../../components/VlogPopup/VlogPopup.jsx';
import TagFilter from '../../components/TagFilter/TagFilter.jsx';
import searchIcon from '../../assets/search.svg';
import filterIcon from '../../assets/filter.svg';
import { api } from '../../api.js';
import { useAuth } from '../../AuthContext.jsx';

export default function Vlogs() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [vlogs, setVlogs] = useState([]);
  const [top, setTop] = useState([]);
  const [search, setSearch] = useState('');
  const [tags, setTags] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const [pageNr, setPageNr] = useState(1);
  const [active, setActive] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/vlogs?tags=' + encodeURIComponent(tags.join(',')))
      .then((data) => setVlogs(data.vlogs))
      .catch((err) => setError(err.message));
  }, [tags, user]);

  function loadTop() {
    api('/vlogs/top')
      .then((data) => setTop(data.vlogs))
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadTop();
  }, [user]);

  async function openVlog(vlog) {
    const data = await api('/vlogs/' + vlog.id);
    setActive(data.vlog);
    setVlogs(vlogs.map((v) => (v.id === vlog.id ? { ...v, views: data.vlog.views } : v)));
  }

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

  async function handleDelete(vlog) {
    if (!window.confirm('Are you sure you want to delete this vlog?')) return;

    try {
      await api('/vlogs/' + vlog.id, 'DELETE');
      setVlogs(vlogs.filter((v) => v.id !== vlog.id));
      loadTop();
    } catch (err) {
      setError(err.message);
    }
  }

  const shown = vlogs.filter((v) => v.title.toLowerCase().includes(search.toLowerCase()));
  const perPage = 6;
  const pages = Math.ceil(shown.length / perPage);
  const visible = shown.slice((pageNr - 1) * perPage, pageNr * perPage);
  const isAdmin = user && user.role === 'admin';

  return (
    <div className='page-container'>
      <Background items={['turtle', 'stick']} page='vlogs' />

      <div className='vlogs-wrapper'>
        <div className='search-wrapper'>
          <input
            placeholder='Search'
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPageNr(1);
            }}
          />
          <img src={searchIcon} alt='' />
        </div>

        <div className='layout-wrapper'>
          <section className='panel-container panel-main'>
            <h1 className='panel-title'>VLOGURI IT</h1>

            <div className='filter-wrapper'>
              <button className='btn-gray' onClick={() => setShowFilter(!showFilter)}>
                <img src={filterIcon} alt='' />
                Filters
              </button>
              {showFilter && (
                <TagFilter
                  selected={tags}
                  onChange={(list) => {
                    setTags(list);
                    setPageNr(1);
                  }}
                />
              )}
            </div>

            {error && <p className='error'>{error}</p>}

            <div className='cards-wrapper'>
              {visible.map((vlog) => (
                <VlogCard
                  key={vlog.id}
                  vlog={vlog}
                  onOpen={openVlog}
                  onLike={handleLike}
                  canDelete={isAdmin}
                  onDelete={handleDelete}
                />
              ))}
            </div>
            {shown.length === 0 && <p className='empty'>No vlogs found.</p>}

            {pages > 1 && (
              <div className='pager-wrapper'>
                <button className='btn-gray' disabled={pageNr === 1} onClick={() => setPageNr(pageNr - 1)}>
                  Prev
                </button>
                <span>
                  {pageNr} / {pages}
                </span>
                <button className='btn-gray' disabled={pageNr === pages} onClick={() => setPageNr(pageNr + 1)}>
                  Next
                </button>
              </div>
            )}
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
