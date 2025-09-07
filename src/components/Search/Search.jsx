import './Search.css'
import search from '../../assets/images/search.png';

const Search = () => {
    return (
    <div className="search-bar">
      <img src={search} className="search" alt="search" />
      <input
        type="text"
        className="search-input"
        placeholder="Search"
      />
      <div className="right-icons">
        <span className="icon">⚙️</span>
      </div>
    </div>
    );
};

export default Search;