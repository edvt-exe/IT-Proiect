import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import AuthCard from '../../components/AuthCard/AuthCard.jsx';
import Input from '../../components/Input/Input.jsx';
import mailIcon from '../../assets/mail.svg';
import lockIcon from '../../assets/lock.svg';
import { useAuth } from '../../AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/profile');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <AuthCard title='Bine ai revenit influencer IT!' className='login'>
      <form className='auth-form' onSubmit={handleSubmit}>
        <div className='fields-wrapper'>
          <Input icon={mailIcon} type='email' placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input icon={lockIcon} type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        {error && <p className='error'>{error}</p>}

        <button className='btn-dark' type='submit'>
          Log in
        </button>
      </form>

      <div className='links-wrapper'>
        <Link to='/forgot-password'>Forgot password</Link>
        <p>
          No account? Press here to{' '}
          <Link className='soft' to='/register'>
            sign up
          </Link>
          .
        </p>
      </div>
    </AuthCard>
  );
}
