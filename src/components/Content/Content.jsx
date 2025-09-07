import './Content.css'
import logo from '../../assets/images/logo.png';

const Content = ({ title, subtitle }) => {
    return (
        <div className="content-section">
            <img src={logo} className="big-logo" alt="big-logo" />
            <h1>{title}</h1>
            <p>{subtitle}</p>
        </div>
    );
};

export default Content;