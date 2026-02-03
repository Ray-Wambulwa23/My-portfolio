import './Portfolio.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
    faGithub, 
    faLinkedin, 
    faInstagram 
} from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

// Custom X (Twitter) Icon Component
const XIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
);

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="social-links">
                <a href="https://github.com/Ray-Wambulwa23" className="social-link" target="_blank" rel="noopener noreferrer">
                    <FontAwesomeIcon icon={faGithub} />
                    <span>GitHub</span>
                </a>
                <a href="https://linkedin.com/in/Geoff Wambulwa" className="social-link" target="_blank" rel="noopener noreferrer">
                    <FontAwesomeIcon icon={faLinkedin} />
                    <span>LinkedIn</span>
                </a>
                <a href="https://x.com/yourusername" className="social-link" target="_blank" rel="noopener noreferrer">
                    <XIcon />
                    <span>X</span>
                </a>
                <a href="https://instagram.com/ray-rcy" className="social-link" target="_blank" rel="noopener noreferrer">
                    <FontAwesomeIcon icon={faInstagram} />
                    <span>Instagram</span>
                </a>
                <a href="mailto:wambulwa6655@gmail.com" className="social-link">
                    <FontAwesomeIcon icon={faEnvelope} />
                    <span>Email</span>
                </a>
            </div>
            <p>&copy; {currentYear} Geofrey Wambulwa Khisa. All rights reserved.</p>
            <p>Built with React, Vite & ❤️</p>
        </footer>
    );
}

export default Footer;