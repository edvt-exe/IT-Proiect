import { useState } from 'react';

import AuthCard from '../../components/AuthCard/AuthCard.jsx';
import Input from '../../components/Input/Input.jsx';
import mailIcon from '../../assets/mail.svg';
import { api } from '../../api.js';
import './ForgotPassword.css';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setMessage('');

        try {
            const data = await api('/auth/forgot-password', 'POST', { email });
            setMessage(data.message);
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <AuthCard title='Forgot password' className='forgot'>
            <form className='auth-form' onSubmit={handleSubmit}>
                <div className='fields-wrapper'>
                    <Input icon={mailIcon} type='email' placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>

                {error && <p className='error'>{error}</p>}
                {message && <p className='message'>{message}</p>}

                <button className='btn-dark' type='submit'>Send</button>
            </form>
        </AuthCard>
    );
}
