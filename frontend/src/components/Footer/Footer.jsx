import "./Footer.css"
import instagram from '../../assets/instagram.svg'
import facebook from '../../assets/facebook.svg'
import youtube from '../../assets/youtube.svg'
import twitch from '../../assets/twitch.svg'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="social-wrapper">
                <a href="https://www.instagram.com/it_lsac/" target="_blank">
                    <img src={instagram} alt="Instagram" />
                </a>
                <a href="https://www.facebook.com/LsacBucuresti" target="_blank">
                    <img src={facebook} alt="Facebook" />
                </a>
                <a href="https://www.youtube.com/@LSACBucuresti" target="_blank">
                    <img src={youtube} alt="YouTube" />
                </a>
                <a href="https://www.twitch.tv/lsac_bucuresti" target="_blank">
                    <img src={twitch} alt="Twitch" />
                </a>
            </div>
        </footer>
    );
}
