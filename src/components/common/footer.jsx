import "../../css/footer.css";

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="container footer-grid">

          <div>
            <h3>Institute of Technology</h3>

            <p>
              University of Gondar
            </p>

            <p>
              Excellence in Engineering,
              Innovation and Research.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>

            <ul>
              <li><a href="#">Admissions</a></li>
              <li><a href="#">Research</a></li>
              <li><a href="#">Programs</a></li>
              <li><a href="#">Downloads</a></li>
            </ul>
          </div>

          <div>
            <h3>Contact</h3>

            <p>Gondar, Ethiopia</p>

            <p>iot@uog.edu.et</p>

            <p>+251 58 XXX XXXX</p>
          </div>

        </div>
      </div>

      <div className="copyright">
        © 2026 University of Gondar. All Rights Reserved.
      </div>

    </footer>
  );
}