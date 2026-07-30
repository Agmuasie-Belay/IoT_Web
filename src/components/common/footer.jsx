import "../../css/footer.css";

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="container footer-grid">

          <div className="footer-brand">
            <h3>Institute of Technology</h3>
            <p className="university-name">University of Gondar</p>
            <p className="tagline">Excellence in Engineering, Innovation and Research.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="LinkedIn">💼</a>
              <a href="#" aria-label="YouTube">▶️</a>
            </div>
          </div>

          <div>
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#">Admissions</a></li>
              <li><a href="#">Research</a></li>
              <li><a href="#">Programs</a></li>
              <li><a href="#">Downloads</a></li>
              <li><a href="#">Student Portal</a></li>
              <li><a href="#">Faculty & Staff</a></li>
            </ul>
          </div>

          <div>
            <h3>Contact</h3>
            <p>📍 Gondar, Ethiopia</p>
            <p>✉️ iot@uog.edu.et</p>
            <p>📞 +251 58 XXX XXXX</p>
            <p className="office-hours">🕐 Mon-Fri: 8:00 AM - 5:00 PM</p>
          </div>

        </div>
      </div>

      <div className="copyright">
        <p>© 2026 University of Gondar. All Rights Reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <span>|</span>
          <a href="#">Terms of Service</a>
          <span>|</span>
          <a href="#">Sitemap</a>
        </div>
      </div>

    </footer>
  );
}