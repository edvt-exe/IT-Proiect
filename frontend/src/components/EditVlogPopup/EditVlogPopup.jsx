import { useState } from 'react';
import Popup from '../Popup/Popup.jsx';
import { api } from '../../api.js';
import playIcon from '../../assets/play.svg';
import './EditVlogPopup.css';

export default function EditVlogPopup({ vlog, onClose, onChanged }) {
  const [title, setTitle] = useState(vlog.title);
  const [description, setDescription] = useState(vlog.description);
  const [tags, setTags] = useState(vlog.tags.join(', '));
  const [error, setError] = useState('');

  async function handleSave(e) {
    e.preventDefault();
    try {
      await api('/vlogs/' + vlog.id, 'PUT', { title, description, tags });
      onChanged();
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    if (!window.confirm('Are you sure you want to delete the vlog?')) return;

    try {
      await api('/vlogs/' + vlog.id, 'DELETE');
      onChanged();
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <Popup title='Edit vlog' className='edit-popup' onClose={onClose}>
      <div className='edit-media'>
        <img src={playIcon} alt='' />
      </div>
      <form className='popup-form' onSubmit={handleSave}>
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

        <div className='buttons-wrapper'>
          <button className='btn-dark' type='submit'>
            Save
          </button>
          <button className='btn-dark' type='button' onClick={handleDelete}>
            Delete video
          </button>
        </div>
      </form>
    </Popup>
  );
}
