import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import AuthCard from '../../components/AuthCard/AuthCard.jsx';
import Input from '../../components/Input/Input.jsx';
import userIcon from '../../assets/user.svg';
import phoneIcon from '../../assets/phone.svg';
import mailIcon from '../../assets/mail.svg';
import lockIcon from '../../assets/lock.svg';
import { api } from '../../api.js';

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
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

    try {
      await api('/auth/register', 'POST', { name, phone, email, password });
      setMessage('Account created successfully! Redirecting to login page...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.message);
    }

  }

  return (
    <AuthCard title='Pregatit sa devii influencer IT?' className='register'>
      <form className='auth-form' onSubmit={handleSubmit}>
        <div className='fields-wrapper'>
          <Input icon={userIcon} placeholder='Full name' value={name} onChange={(e) => setName(e.target.value)} />
          <Input icon={phoneIcon} type='tel' placeholder='Telephone' value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} />
          <Input icon={mailIcon} type='email' placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input icon={lockIcon} type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
          <Input icon={lockIcon} type='password' placeholder='Confirm Password' value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </div>

        {error && <p className='error'>{error}</p>}
        {message && <p className='message'>{message}</p>}

        <button className='btn-dark' type='submit'>
          Sign up
        </button>
      </form>
    </AuthCard>
  );
}
