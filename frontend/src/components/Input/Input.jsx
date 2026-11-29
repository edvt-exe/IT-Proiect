import './Input.css';

export default function Input({ icon, type = 'text', placeholder, value, onChange }) {
    return (
        <label className="input">
            <img src={icon} alt='' />
            <input type={type} placeholder={placeholder} value={value} onChange={onChange} />
        </label>
    );
}

