import { useState } from 'react';

import AuthCard from '../../components/AuthCard/AuthCard.jsx';
import Input from '../../components/Input/Input.jsx';
import mailIcon from '../../assets/mail.svg';
import lockIcon from '../../assets/lock.svg';
import './ForgotPassword.css';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        console.log({ email });
    }

    return (
        <AuthCard title='Forgot password' className='forgot'>
            <form className='auth-form' onSubmit={handleSubmit}>
                <div className='fields-wrapper'>
                    <Input icon={mailIcon} placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <button className='btn-dark' type='submit'>Send</button>
            </form>
        </AuthCard>
    );
}