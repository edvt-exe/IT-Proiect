import './VlogCard.css';
import { BASE } from '../../api.js';
import likeOff from '../../assets/like.svg';
import likeOn from '../../assets/like.svg';
import playIcon from '../../assets/play.svg';

export default function VlogCard({ vlog, onOpen, onLike, canDelete, onDelete }) {
  return (
    <div className='vcard-container'>
      <div className='vcard-thumb' onClick={() => onOpen(vlog)}>
        {vlog.image && <img src={BASE + vlog.image} alt={vlog.title} />}
        <img className='vcard-play' src={playIcon} alt='' />
      </div>

      <div className='vcard-row'>
        <h3 className='vcard-title' onClick={() => onOpen(vlog)}>
          {vlog.title}
        </h3>
        <button className='vcard-like' onClick={() => onLike(vlog)}>
          <img src={vlog.liked ? likeOn : likeOff} alt='like' />
          {vlog.likes}
        </button>
      </div>

      <p className='vcard-views'>{vlog.views} views</p>

      <div className='tags-wrapper'>
        <b className='tags-label'>Tags:</b>
        {vlog.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      {canDelete && (
        <button className='vcard-delete' onClick={() => onDelete(vlog)}>
          Delete
        </button>
      )}
    </div>
  );
}
