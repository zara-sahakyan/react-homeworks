import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h4>Learn React</h4>
          <ul>
            <li><a href="#">Quick Steart</a></li>
            <li><a href="#">Installation</a></li>
            <li><a href="#">Describing the UI</a></li>
            <li><a href="#">Adding Interactivity</a></li>
            <li><a href="#">Managing State</a></li>
            <li><a href="#">Escape Hatches</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Api Reference</h4>
          <ul>
            <li><a href="#">React APIs</a></li>
            <li><a href="#">React DOM APIs</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Community</h4>
          <ul>
            <li><a href="#">Code of Conduct</a></li>
            <li><a href="#">Meet the Team</a></li>
            <li><a href="#">Docs Contributors</a></li>
            <li><a href="#">Acknoledgements</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>More</h4>
          <ul>
            <li><a href="#">Blog</a></li>
            <li><a href="#">React Native</a></li>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Terms</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
