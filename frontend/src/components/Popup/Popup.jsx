import { useEffect, useState } from 'react';
import './Popup.css';

export default function Popup({ title, onClose, className, fit, children }) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!fit) return;

    function calc() {
      const byHeight = (window.innerHeight - fit.top - 16) / fit.h;
      const byWidth = (window.innerWidth - 40) / fit.w;
      setScale(Math.min(1, byHeight, byWidth));
    }

    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, [fit]);

  return (
    <div className='popup-wrapper' onClick={onClose}>
      <div
        className={'popup-container ' + (className || '')}
        style={{ '--popup-scale': scale }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className='popup-close' onClick={onClose}>
          x
        </button>
        {title && <h2 className='popup-title'>{title}</h2>}
        {children}
      </div>
    </div>
  );
}
