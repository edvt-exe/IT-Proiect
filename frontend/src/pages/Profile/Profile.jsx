import { useEffect, useState } from 'react';
import './Profile.css';
import Background from '../../components/Background/Background.jsx';
import TagFilter from '../../components/TagFilter/TagFilter.jsx';
import filterIcon from '../../assets/filter.svg';
import playIcon from '../../assets/play.svg';
import cameraIcon from '../../assets/camera-profile.svg';
import { api, BASE } from '../../api.js';
import { useAuth } from '../../AuthContext.jsx';
import PostVlogPopup from '../../components/PostVlogPopup/PostVlogPopup.jsx';
import EditVlogPopup from '../../components/EditVlogPopup/EditVlogPopup.jsx';

export default function Profile() {
  const { user } = useAuth();
  const [vlogs, setVlogs] = useState([]);
  const [tags, setTags] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [showPost, setShowPost] = useState(false);

  function loadVlogs() {
    api('/vlogs/mine')
      .then((data) => setVlogs(data.vlogs))
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadVlogs();
  }, []);

  const shown = tags.length > 0 ? vlogs.filter((v) => v.tags.some((t) => tags.includes(t))) : vlogs;

  return (
    <div className='page-container'>
      <Background page={showPost ? 'post' : undefined} />

      <div className={'profile-wrapper' + (showPost ? ' behind-post' : '')}>
        <div className='profile-container'>
          <div className='profile-head'>
            <div className='profile-avatar'>
              <img className='avatar-camera' src={cameraIcon} alt='' />
            </div>
            <div>
              <h1>{user.name}</h1>
              <p>{user.email}</p>
              <p>{user.phone}</p>
              <div className='profile-sub'>
                <p>Subscribers : {user.subscribers || 0}</p>
                <button className='btn-gray' type='button'>
                  Edit Profile
                </button>
              </div>
            </div>
          </div>

          <div className='toolbar-wrapper'>
            <button className='btn-gray' onClick={() => setShowPost(true)}>
              Create Post
            </button>
            <h2>My Vlogs</h2>
            <div className='filter-wrapper'>
              <button className='btn-gray' onClick={() => setShowFilter(!showFilter)}>
                <img src={filterIcon} alt='' />
                Filters
              </button>
              {showFilter && <TagFilter selected={tags} onChange={setTags} />}
            </div>
          </div>

          {error && <p className='error'>{error}</p>}

          <div className='grid-wrapper'>
            {shown.map((vlog) => (
              <div className='my-vlog' key={vlog.id}>
                <div className='my-thumb'>{vlog.image && <img src={BASE + vlog.image} alt={vlog.title} />}
                  <img className='my-play' src={playIcon} alt='' />
                </div>
                <div className='my-row'>
                  <h3>{vlog.title}</h3>
                  <button onClick={() => setEditing(vlog)}>...</button>
                </div>
                <p className='my-views'>
                  {vlog.views}<span className='views-word'> views</span>
                </p>
              </div>
            ))}
          </div>

          {shown.length === 0 && <p className='empty'>No vlogs found.</p>}
        </div>
      </div>
      {showPost && <PostVlogPopup onClose={() => setShowPost(false)} onChanged={loadVlogs} />}
      {editing && <EditVlogPopup vlog={editing} onClose={() => setEditing(null)} onChanged={loadVlogs} />}
    </div>
  );
}
