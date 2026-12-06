import './Input.css';

export default function Input({ icon, type = 'text', placeholder, value, onChange }) {
    return (
        <label className="input">
            <span className='input-icon'>
                <img src={icon} alt='' />
            </span>
            <input type={type} placeholder={placeholder} value={value} onChange={onChange} />
        </label>
    );
}
