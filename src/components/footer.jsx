export default function Footer() {
  return (
    <footer className="bg-[#f2f2f2] text-[#8C1515] font-['Segoe_UI','Tahoma','Geneva','Verdana',sans-serif]">
      <div className="py-16 px-5">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

            {/* Brand Section */}
            <div className="flex flex-col">
              <h3 className="text-[#8C1515] text-lg font-semibold mb-4 pb-2 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-[#8C1515] after:rounded">
                Institute of Technology
              </h3>
              <p className="font-semibold text-base mt-1">University of Gondar</p>
              <p className="italic opacity-80 mb-4">Excellence in Engineering, Innovation and Research.</p>
              
              {/* Social Links */}
              <div className="flex gap-4 mt-4">
                <a href="#" className="inline-flex items-center justify-center w-10 h-10 border-2 border-[#8C1515] rounded-full text-xl transition-all duration-300 opacity-70 hover:bg-[#8C1515] hover:text-white hover:opacity-100 hover:-translate-y-1 hover:shadow-lg" aria-label="Facebook">📘</a>
                <a href="#" className="inline-flex items-center justify-center w-10 h-10 border-2 border-[#8C1515] rounded-full text-xl transition-all duration-300 opacity-70 hover:bg-[#8C1515] hover:text-white hover:opacity-100 hover:-translate-y-1 hover:shadow-lg" aria-label="Twitter">🐦</a>
                <a href="#" className="inline-flex items-center justify-center w-10 h-10 border-2 border-[#8C1515] rounded-full text-xl transition-all duration-300 opacity-70 hover:bg-[#8C1515] hover:text-white hover:opacity-100 hover:-translate-y-1 hover:shadow-lg" aria-label="LinkedIn">💼</a>
                <a href="#" className="inline-flex items-center justify-center w-10 h-10 border-2 border-[#8C1515] rounded-full text-xl transition-all duration-300 opacity-70 hover:bg-[#8C1515] hover:text-white hover:opacity-100 hover:-translate-y-1 hover:shadow-lg" aria-label="YouTube">▶️</a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col">
              <h3 className="text-[#8C1515] text-lg font-semibold mb-4 pb-2 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-[#8C1515] after:rounded">
                Quick Links
              </h3>
              <ul className="list-none p-0 space-y-2.5">
                <li><a href="#" className="text-[#8C1515] no-underline opacity-85 hover:opacity-100 hover:pl-1 transition-all duration-300">Admissions</a></li>
                <li><a href="#" className="text-[#8C1515] no-underline opacity-85 hover:opacity-100 hover:pl-1 transition-all duration-300">Research</a></li>
                <li><a href="#" className="text-[#8C1515] no-underline opacity-85 hover:opacity-100 hover:pl-1 transition-all duration-300">Programs</a></li>
                <li><a href="#" className="text-[#8C1515] no-underline opacity-85 hover:opacity-100 hover:pl-1 transition-all duration-300">Downloads</a></li>
                <li><a href="#" className="text-[#8C1515] no-underline opacity-85 hover:opacity-100 hover:pl-1 transition-all duration-300">Student Portal</a></li>
                <li><a href="#" className="text-[#8C1515] no-underline opacity-85 hover:opacity-100 hover:pl-1 transition-all duration-300">Faculty &amp; Staff</a></li>
              </ul>
            </div>

            {/* Contact Section */}
            <div className="flex flex-col">
              <h3 className="text-[#8C1515] text-lg font-semibold mb-4 pb-2 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-[#8C1515] after:rounded">
                Contact
              </h3>
              <p className="mb-2">📍 Gondar, Ethiopia</p>
              <p className="mb-2">✉️ iot@uog.edu.et</p>
              <p className="mb-2">📞 +251 58 XXX XXXX</p>
              <p className="opacity-85 text-sm mt-2.5">🕐 Mon-Fri: 8:00 AM - 5:00 PM</p>
            </div>

          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-[#8C1515] text-white py-5 text-center">
        <p className="m-0">© 2026 University of Gondar. All Rights Reserved.</p>
        <div className="flex justify-center gap-4 mt-2.5 flex-wrap">
          <a href="#" className="text-white no-underline text-sm opacity-80 hover:opacity-100 hover:underline transition-opacity duration-300">Privacy Policy</a>
          <span className="opacity-40">|</span>
          <a href="#" className="text-white no-underline text-sm opacity-80 hover:opacity-100 hover:underline transition-opacity duration-300">Terms of Service</a>
          <span className="opacity-40">|</span>
          <a href="#" className="text-white no-underline text-sm opacity-80 hover:opacity-100 hover:underline transition-opacity duration-300">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}