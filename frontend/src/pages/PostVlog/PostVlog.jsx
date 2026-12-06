import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './PostVlog.css';
import Background from '../../components/Background/Background.jsx';
import { api } from '../../api.js';
import clipIcon from '../../assets/clip.svg';

export default function PostVlog() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    try {
      await api('/vlogs', 'POST', { title, description, tags });
      setMessage('Vlog posted successfully! Redirecting to profile...');
      setTimeout(() => navigate('/profile'), 1000);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className='page-container'>
      <Background page='post' />

      <div className='post-wrapper'>
        <div className='post-card'>
          <Link className='post-close' to='/profile'>
            x
          </Link>

          <form className='post-form' onSubmit={handleSubmit}>
            <div className='post-media'>
              <button className='pill-btn' type='button'>
                <img className='pill-icon' src={clipIcon} alt='' />
                Upload video
              </button>
            </div>

            <div className='post-fields'>
              <label className='post-field'>
                <span>Video name:</span>
                <input value={title} onChange={(e) => setTitle(e.target.value)} />
              </label>
              <label className='post-field'>
                <span>Description:</span>
                <input value={description} onChange={(e) => setDescription(e.target.value)} />
              </label>
              <label className='post-field'>
                <span>Tags:</span>
                <input value={tags} onChange={(e) => setTags(e.target.value)} />
              </label>

              {error && <p className='error'>{error}</p>}
              {message && <p className='message'>{message}</p>}

              <button className='btn-dark' type='submit'>
                Post vlog
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
