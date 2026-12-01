import './Popup.css';

export default function Popup({ title, onClose, className, children }) {
  return (
    <div className='popup-wrapper' onClick={onClose}>
      <div className={'popup-container ' + (className || '')} onClick={(e) => e.stopPropagation()}>
        <button className='popup-close' onClick={onClose}>
          x
        </button>
        {title && <h2 className='popup-title'>{title}</h2>}
        {children}
      </div>
    </div>
  );
}
