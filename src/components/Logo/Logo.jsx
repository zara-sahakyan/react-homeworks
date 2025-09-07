import './Logo.css'
import logo from '../../assets/images/logo.png';
const Logo = () => {
    return (
        <div className="logo-section">
            <img src={logo} className="logo" alt="logo" />
                    <a className="link-version"
            href="https://react.dev/versions"
            target="_blank"
            >v19.1</a>
        </div>
    );
};

export default Logo;