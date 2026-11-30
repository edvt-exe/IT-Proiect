import './VlogCard.css';
import { BASE } from '../../api.js';
import likeOff from '../../assets/like.svg';
import likeOn from '../../assets/like-on.svg';

export default function VlogCard({ vlog, onOpen, onLike }) {
  return (
    <div className='vcard-container'>
      <div className='vcard-thumb' onClick={() => onOpen(vlog)}>
        {vlog.image && <img src={BASE + vlog.image} alt={vlog.title} />}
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
        {vlog.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </div>
  );
}
