import { useState } from 'react';

import AuthCard from '../../components/AuthCard/AuthCard.jsx';
import Input from '../../components/Input/Input.jsx';
import userIcon from '../../assets/user.svg';
import phoneIcon from '../../assets/phone.svg';
import mailIcon from '../../assets/mail.svg';
import lockIcon from '../../assets/lock.svg';

export default function Register() {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [error, setError] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        setError('');

        if (password.length < 6) {
            setError('Password must have at least 6 characters long.');
            return;
        }

        if (password !== confirm) {
            setError('Passwords are not the same.');
            return;
        }

        console.log({ name, phone, email, password });
    }

    return (
        <AuthCard title='Pregatit sa devii influencer IT?'>
            <form className='auth-form' onSubmit={handleSubmit}>
                <div className='fields-wrapper'>
                    <Input icon={userIcon} placeholder='Full name' value={name} onChange={(e) => setName(e.target.value)} />
                    <Input icon={phoneIcon} placeholder='Telephone' value={phone} onChange={(e) => setPhone(e.target.value)} />
                    <Input icon={mailIcon} placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)} />
                    <Input icon={lockIcon} placeholder='Password' type='password' value={password} onChange={(e) => setPassword(e.target.value)} />
                    <Input icon={lockIcon} placeholder='Confirm Password' type='password' value={confirm} onChange={(e) => setConfirm(e.target.value)} />
                </div>

                {error && <p className='error'>{error}</p>}

                <button className='btn-dark' type='submit'>
                    Sign up
                </button>
            </form>
        </AuthCard>
    );
}