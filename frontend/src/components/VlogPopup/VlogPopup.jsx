import './VlogPopup.css';
import Popup from '../Popup/Popup.jsx';
import { BASE } from '../../api.js';

export default function VlogPopup({ vlog, onClose }) {
  return (
    <Popup onClose={onClose}>
      {vlog.video ? (
        <video className='vm-media' src={BASE + vlog.video} controls />
      ) : (
        vlog.image && <img className='vm-media' src={BASE + vlog.image} alt={vlog.title} />
      )}

      <h2 className='vm-title'>{vlog.title}</h2>
      <p className='vm-meta'>
        de {vlog.author} · {vlog.views} views · {vlog.likes} like-uri
      </p>
      <p className='vm-text'>{vlog.description}</p>

      <div className='tags-wrapper'>
        {vlog.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </Popup>
  );
}
