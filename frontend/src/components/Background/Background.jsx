import './Background.css';

import turtle from '../../assets/turtle.svg'
import stick from '../../assets/stick.svg'
import characters from '../../assets/characters.svg'

export default function Background({ items = ['turtle', 'stick', 'characters'], page = '' }) {
    return (
        <div className={'background-container ' + page}>
            {items.includes('turtle') && <img className='background-turtle' src={turtle} alt='' />}
            {items.includes('stick') && <img className='background-stick' src={stick} alt='' />}
            {items.includes('characters') && <img className='background-characters' src={characters} alt='' />}
        </div>
    );
}
