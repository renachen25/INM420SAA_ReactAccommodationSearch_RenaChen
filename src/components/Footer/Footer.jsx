import { Link } from 'react-router-dom'
import './Footer.css'
import label3 from '../../assets/images/Label3.png'
import tripnestLogo from '../../assets/images/Logo2.png'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>Your go-to platform for finding the perfect accommodation worldwide.</p>
        </div>
        <div className="footer-nav-group">
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#browse">Browse</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: info@tripnest.com</p>
            <p>Phone: (555) 123-4567</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 TripNest. All rights reserved.</p>
        <div className="footer-label-wrap">
          <img src={label3} alt="" className="footer-label" />
          <Link
            to="/"
            className="footer-label-logo-link"
            aria-label="TripNest home"
          >
            <img src={tripnestLogo} alt="" className="footer-label-logo" />
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
