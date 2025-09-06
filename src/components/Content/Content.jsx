import './Content.css'
import logo from '../../logo.png';

const Content = () => {
    return (
        <>
        <img src={logo} className="big-logo" alt="big-logo" />
        <h1>React</h1>
        <p>The library for web and native user interfaces</p>
        <div class="button-container">
            <button class="btn blue-btn">Learn React</button>
            <button class="btn white-btn">API Reference</button>
        </div>
        </>
    );
};

export default Content;