import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import AuthCard from '../../components/AuthCard/AuthCard.jsx';
import Input from '../../components/Input/Input.jsx';
import lockIcon from '../../assets/lock.svg';
import { api } from '../../api.js';
import '../ForgotPassword/ForgotPassword.css';

export default function ResetPassword() {
    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setMessage('');

        if (password !== confirm) {
            setError('the passwords do not match');
            return;
        }

        try {
            await api('/auth/reset-password', 'POST', { token, password });
            setMessage('Password changed! Redirecting to login...');
            setTimeout(() => navigate('/login'), 1500);
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <AuthCard title='Reset password' className='forgot reset'>
            <form className='auth-form' onSubmit={handleSubmit}>
                <div className='fields-wrapper'>
                    <Input icon={lockIcon} type='password' placeholder='New password' value={password} onChange={(e) => setPassword(e.target.value)} />
                    <Input icon={lockIcon} type='password' placeholder='Confirm password' value={confirm} onChange={(e) => setConfirm(e.target.value)} />
                </div>

                {error && <p className='error'>{error}</p>}
                {message && <p className='message'>{message}</p>}

                <button className='btn-dark' type='submit'>Reset</button>
            </form>
        </AuthCard>
    );
}
