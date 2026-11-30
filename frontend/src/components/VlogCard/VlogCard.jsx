import './VlogCard.css';
import { BASE } from '../../api.js';

export default function VlogCard({ vlog, onOpen }) {
  return (
    <div className='vcard-container'>
      <div className='vcard-thumb' onClick={() => onOpen(vlog)}>
        {vlog.image && <img src={BASE + vlog.image} alt={vlog.title} />}
      </div>

      <div className='vcard-row'>
        <h3 className='vcard-title' onClick={() => onOpen(vlog)}>
          {vlog.title}
        </h3>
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
