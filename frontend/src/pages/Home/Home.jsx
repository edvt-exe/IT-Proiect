import './Home.css';
import turtle from '../../assets/turtle.svg';
import stick from '../../assets/stick.svg';
import characters from '../../assets/characters.svg';
import logoIt from '../../assets/logo-it.svg';
import logoBig from '../../assets/logo-big.svg';
import frame from '../../assets/frame.svg';
import frameMid from '../../assets/frame-mid.svg';
import frameMobile from '../../assets/frame-mobile.svg';
import Footer from '../../components/Footer/Footer.jsx';
import { useAuth } from '../../AuthContext.jsx';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className='home-container'>
      <section className='hero-wrapper'>
        <img className='hero-turtle' src={turtle} alt='' />
        <img className='hero-logo' src={logoIt} alt='Vlog IT' />
        <img className='hero-text' src={logoBig} alt='VLOGS' />
        <img className='hero-stick' src={stick} alt='' />
        <img className='hero-characters' src={characters} alt='' />
        <img className='hero-frame-desktop' src={frame} alt='' />
        <img className='hero-frame-mid' src={frameMid} alt='' />
        <img className='hero-frame-mobile' src={frameMobile} alt='' />
      </section>

      <section className='band-wrapper'>
        <h2>{user ? 'Ai intrat în cont! Hatz cu vlog' : 'Bine ai venit la platforma de vloguri a departamentului de IT!'}</h2>
      </section>

      <section className='bottom-wrapper'>
        <img className='bottom-stick' src={stick} alt='' />
        <img className='bottom-turtle' src={turtle} alt='' />
        <div className='bottom-frame'>
          <img src={characters} alt='' />
        </div>
      </section>

      <Footer />
    </div>
  );
}
