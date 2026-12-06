import './VlogPopup.css';
import Popup from '../Popup/Popup.jsx';
import { BASE } from '../../api.js';
import playIcon from '../../assets/play.svg';
import likeIcon from '../../assets/like.svg';

const fit = { w: 1622, h: 905, top: 115 };

export default function VlogPopup({ vlog, onClose }) {
  return (
    <Popup className='vlog-popup' fit={fit} onClose={onClose}>
      {vlog.video ? (
        <video
          className='vm-media'
          src={BASE + vlog.video}
          poster={vlog.image ? BASE + vlog.image : undefined}
          controls
        />
      ) : (
        vlog.image && <img className='vm-media' src={BASE + vlog.image} alt={vlog.title} />
      )}
      {!vlog.video && !vlog.image && <div className='vm-media vm-empty'></div>}

      {!vlog.video && <img className='vm-play' src={playIcon} alt='' />}

      <h2 className='vm-title'>{vlog.title}</h2>
      <p className={vlog.liked ? 'vm-like liked' : 'vm-like'}>
        <img src={likeIcon} alt='' />
        {vlog.likes}
      </p>
      <p className='vm-meta'>
        <span className='vm-author'>de {vlog.author} · </span>
        {vlog.views} views
        <span className='vm-likes-text'> · {vlog.likes} like-uri</span>
      </p>
      <p className='vm-ago'>12h ago</p>
      <p className='vm-text'>{vlog.description}</p>

      <div className='tags-wrapper'>
        <b className='tags-label'>Tags:</b>
        {vlog.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <h3 className='vm-comments'>10 Comments</h3>
      <p className='vm-leave'>Leave a comment...</p>
      <div className='vm-line'></div>
    </Popup>
  );
}
