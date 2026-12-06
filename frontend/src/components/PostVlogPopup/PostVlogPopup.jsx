import { useRef, useState } from 'react';
import Popup from '../Popup/Popup.jsx';
import { api } from '../../api.js';
import clipIcon from '../../assets/clip.svg';
import './PostVlogPopup.css';

const fit = { w: 1184, h: 639, top: 16 };

export default function PostVlogPopup({ onClose, onChanged }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [video, setVideo] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const imageInput = useRef(null);
  const videoInput = useRef(null);

  function chooseImage(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('The placeholder must be an image.');
      return;
    }
    setError('');
    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  function chooseVideo(file) {
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setError('The video file must be a video.');
      return;
    }
    setError('');
    setVideo(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);

    const file = e.dataTransfer.files[0];
    if (!file) return;

    if (file.type.startsWith('video/')) {
      chooseVideo(file);
    } else {
      chooseImage(file);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const data = new FormData();
    data.append('title', title);
    data.append('description', description);
    data.append('tags', tags);
    if (image) {
      data.append('image', image);
    }
    if (video) {
      data.append('video', video);
    }

    try {
      await api('/vlogs', 'POST', data);
      setMessage('Vlog posted successfully!');
      onChanged();
      setTimeout(onClose, 1000);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <Popup className='post-popup' fit={fit} onClose={onClose}>
      <form className='post-form' onSubmit={handleSubmit}>
        <div
          className={dragging ? 'post-media dragging' : 'post-media'}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          {image && <img className='post-preview' src={preview} alt='' />}

          <button className='pill-btn' type='button' onClick={() => videoInput.current.click()}>
            <img className='pill-icon' src={clipIcon} alt='' />
            {video ? 'Change video' : 'Upload video'}
          </button>
          <button className='pill-btn wide' type='button' onClick={() => imageInput.current.click()}>
            <img className='pill-icon' src={clipIcon} alt='' />
            {image ? 'Change placeholder image' : 'Upload placeholder image'}
          </button>
          <input
            ref={imageInput}
            type='file'
            accept='image/*'
            hidden
            onChange={(e) => chooseImage(e.target.files[0])}
          />
          <input
            ref={videoInput}
            type='file'
            accept='video/*'
            hidden
            onChange={(e) => chooseVideo(e.target.files[0])}
          />
          {video && <p className='file-name'>Video: {video.name}</p>}
          {image && <p className='file-name'>Image: {image.name}</p>}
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
    </Popup>
  );
}
