import { useState } from 'react';
import { Link } from 'react-router-dom';

import AuthCard from '../../components/AuthCard/AuthCard.jsx';
import Input from '../../components/Input/Input.jsx';
import mailIcon from '../../assets/mail.svg';
import lockIcon from '../../assets/lock.svg';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        console.log({ email, password });
    }

    return (
        <AuthCard title='Bine ai revenit influencer IT!'>
            <form className='auth-form' onSubmit={handleSubmit}>
                <div className='fields-wrapper'>
                    <Input icon={mailIcon} placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)} />
                    <Input icon={lockIcon} placeholder='Password' type='password' value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>

                <button className='btn-dark' type='submit'>
                    Log in
                </button>
            </form>

            <div className='links-wrapper'>
                <Link to='/forgot-password'>Forgot password?</Link>
                <p>
                    No account yet? Press here to{' '}
                    <Link className='soft' to='/register'>
                        sign up
                    </Link>
                    .
                </p>
            </div>
        </AuthCard>
    );
}