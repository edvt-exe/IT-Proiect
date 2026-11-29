import './AuthCard.css';
import Background from '../Background/Background.jsx';

export default function AuthCard({ title, children, className }) {
    return (
        <div className={'page-container ' + (className || '')}>
            <Background />
            <div className="auth-wrapper">
                <div className="auth-container">
                    <div className="auth-title">{title}</div>
                    {children}
                </div>
            </div>
        </div>
    );
}