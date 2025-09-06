import Logo from '../Logo/Logo'
import Menu from '../Menu/Menu';
import Search from '../Search/Search';
import './Header.css'

const Header = () => {
    return (
        <div className="nav-container">
            <Logo/>
            <Search/>
            <Menu/>
        </div>
    );
};

export default Header;