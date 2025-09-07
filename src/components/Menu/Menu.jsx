import './Menu.css'
import w3 from '../../assets/images/w3.png';
import xa from '../../assets/images/xa.png';
import github from '../../assets/images/github.png';

const Menu = () => {
    return (
    <ul className="menu">
      <li>Learn</li>
      <li>Reference</li>
      <li>Community</li>
      <li>Blog</li>
      <li><img src={w3} alt="w3" /></li>
      <li><img src={xa} className="xa" alt="xa" /></li>
      <li><img src={github} className="github" alt="github" /></li>
      <li></li>

    </ul>
    );
};

export default Menu;