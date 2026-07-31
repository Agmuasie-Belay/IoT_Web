// footer.jsx
import logo from "/src/assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#f2f2f2] text-[#1f158c] font-['Segoe_UI','Tahoma','Geneva','Verdana',sans-serif] border-l-0">
      {/* ===== DECORATIVE TOP BORDER WITH PATTERN ===== */}
      <div className="relative">
        <div className="h-1.5 bg-gradient-to-r from-[#27158c] via-[#2d3ab2] to-[#15158c] opacity-70"></div>
        <div className="absolute inset-0 flex items-center justify-between px-4 opacity-30">
          <span className="w-1 h-1 bg-[#3a2db2] rounded-full"></span>
          <span className="w-1 h-1 bg-[#3a2db2] rounded-full"></span>
          <span className="w-1 h-1 bg-[#3a2db2] rounded-full"></span>
          <span className="w-1 h-1 bg-[#3a2db2] rounded-full"></span>
          <span className="w-1 h-1 bg-[#3a2db2] rounded-full"></span>
        </div>
      </div>

      {/* ===== ROW 1: IDENTITY BAND ===== */}
      <div className="border-b border-[#090051]/10 bg-gradient-to-r from-[#090051]/5 via-transparent to-[#090051]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 py-4 sm:py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="relative group flex-shrink-0">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#1d158c] to-[#2d36b2] rounded-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500 blur-sm"></div>
                <img 
                  src={logo} 
                  alt="University of Gondar - Institute of Technology Logo" 
                  className="h-12 sm:h-14 w-auto object-contain drop-shadow-sm relative"
                />
                <div className="absolute -bottom-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-[#2d31b2] rounded-full opacity-60 animate-pulse"></div>
              </div>
              <div className="border-l-2 border-[#090051]/30 pl-2 sm:pl-3">
                <h2 className="text-base sm:text-xl md:text-2xl font-bold text-[#1d158c] font-['Merriweather',serif] leading-tight tracking-wide">
                  Institute of Technology
                </h2>
                <p className="text-[10px] sm:text-xs text-[#090051]/60 font-medium tracking-wider uppercase flex flex-wrap items-center gap-1 sm:gap-2">
                  University of Gondar
                  <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-[#3a2db2] rounded-full inline-block"></span>
                  <span className="text-[#090051]/40 font-light normal-case">Est. 1954</span>
                </p>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#090051]/10 to-[#3a2db2]/10 rounded-full blur-sm"></div>
              <p className="relative text-[#090051]/70 italic text-xs md:text-sm font-light text-center md:text-right bg-white/40 px-5 py-2 rounded-full shadow-sm border border-[#090051]/5 backdrop-blur-sm">
                &ldquo;Building Future Engineers Through Innovation&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== ROW 2: LINK COLUMNS ===== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-5 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">

          {/* Quick Links */}
          <div className="relative group lg:pl-10 md:pl-6">
            <div className="absolute -top-1 left-0 w-10 h-0.5 bg-gradient-to-r from-[#3a2db2] to-[#090051] opacity-60 rounded-full group-hover:w-14 transition-all duration-500"></div>
            <div className="absolute top-0 left-0 bottom-0 w-0.5 bg-gradient-to-b from-[#3a2db2]/30 to-transparent opacity-40 hidden lg:block"></div>
            
            <h3 className="text-[#090051] text-[10px] sm:text-[11px] font-bold uppercase tracking-widest mb-3 pb-2 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-gradient-to-r after:from-[#090051] after:to-[#3a2db2] after:rounded">
              Quick Links
            </h3>
            <ul className="space-y-1.5">
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Home
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  About
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Academics
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Admissions
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Departments
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  News &amp; Events
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
            </ul>
            <div className="flex gap-1 mt-3 opacity-30">
              <span className="w-1 h-1 bg-[#090051] rounded-full"></span>
              <span className="w-1 h-1 bg-[#090051] rounded-full"></span>
              <span className="w-1 h-1 bg-[#090051] rounded-full"></span>
            </div>
          </div>

          {/* Student Services */}
          <div className="relative group">
            <div className="absolute -top-1 left-0 w-10 h-0.5 bg-gradient-to-r from-[#3a2db2] to-[#090051] opacity-60 rounded-full group-hover:w-14 transition-all duration-500"></div>
            <h3 className="text-[#090051] text-[10px] sm:text-[11px] font-bold uppercase tracking-widest mb-3 pb-2 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-gradient-to-r after:from-[#090051] after:to-[#3a2db2] after:rounded">
              Student Services
            </h3>
            <ul className="space-y-1.5">
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Student Portal
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  E-Learning
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Library
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Registrar
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Downloads
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
            </ul>
          </div>

          {/* Research */}
          <div className="relative group">
            <div className="absolute -top-1 left-0 w-10 h-0.5 bg-gradient-to-r from-[#3a2db2] to-[#090051] opacity-60 rounded-full group-hover:w-14 transition-all duration-500"></div>
            <h3 className="text-[#090051] text-[10px] sm:text-[11px] font-bold uppercase tracking-widest mb-3 pb-2 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-gradient-to-r after:from-[#090051] after:to-[#3a2db2] after:rounded">
              Research
            </h3>
            <ul className="space-y-1.5">
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Research Centers
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Innovation Hub
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Publications
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Projects
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
              <li><a href="#" className="text-[#090051]/70 hover:text-[#090051] hover:pl-2 sm:hover:pl-3 transition-all duration-300 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/link">
                <span className="text-[#3a2db2] text-[9px] sm:text-[10px] font-bold transition-transform duration-300 group-hover/link:translate-x-0.5">▸</span> 
                <span className="relative">
                  Laboratories
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </span>
              </a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="relative group">
            <div className="absolute -top-1 left-0 w-10 h-0.5 bg-gradient-to-r from-[#3a2db2] to-[#090051] opacity-60 rounded-full group-hover:w-14 transition-all duration-500"></div>
            <h3 className="text-[#090051] text-[10px] sm:text-[11px] font-bold uppercase tracking-widest mb-3 pb-2 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-gradient-to-r after:from-[#090051] after:to-[#3a2db2] after:rounded">
              Contact
            </h3>
            <ul className="space-y-1.5">
              <li className="text-[#090051]/70 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/contact">
                <span className="text-[#3a2db2] text-sm sm:text-[14px] transition-transform duration-300 group-hover/contact:scale-110">📍</span> 
                <span className="text-xs sm:text-[13px]">Fasil Campus, Gondar</span>
              </li>
              <li className="text-[#090051]/70 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/contact">
                <span className="text-[#3a2db2] text-sm sm:text-[14px] transition-transform duration-300 group-hover/contact:scale-110">✉️</span> 
                <a href="mailto:info@uog.edu.et" className="hover:text-[#090051] transition-colors relative group/link text-xs sm:text-[13px]">
                  info@uog.edu.et
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </a>
              </li>
              <li className="text-[#090051]/70 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/contact">
                <span className="text-[#3a2db2] text-sm sm:text-[14px] transition-transform duration-300 group-hover/contact:scale-110">📞</span>
                <a href="tel:+251581141232" className="hover:text-[#090051] transition-colors relative group/link text-xs sm:text-[13px]">
                  +251 581 14 1232
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </a>
              </li>
              <li className="text-[#090051]/70 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/contact">
                <span className="text-[#3a2db2] text-sm sm:text-[14px] transition-transform duration-300 group-hover/contact:scale-110">🕐</span> 
                <span className="text-xs sm:text-[13px]">Mon-Fri: 8:00 AM - 5:00 PM</span>
              </li>
              <li className="text-[#090051]/70 text-xs sm:text-[13px] flex items-center gap-1.5 font-medium group/contact">
                <span className="text-[#3a2db2] text-sm sm:text-[14px] transition-transform duration-300 group-hover/contact:scale-110">🌐</span>
                <a href="#" className="hover:text-[#090051] transition-colors relative group/link text-xs sm:text-[13px]">
                  Google Maps
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ===== DECORATIVE DIVIDER ===== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-5">
        <div className="relative">
          <div className="h-0.5 bg-gradient-to-r from-transparent via-[#090051]/20 to-transparent"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="px-4 bg-[#f2f2f2]">
              <span className="text-[#090051]/20 text-[9px] sm:text-[10px] tracking-widest">✦ ✦ ✦</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== ROW 3: SOCIAL MEDIA & LEGAL ===== */}
      <div className="border-t border-[#090051]/10 bg-gradient-to-l from-[#090051]/5 via-transparent to-[#090051]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 py-4 sm:py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-5">
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#090051]/60 tracking-wider">Follow Us:</span>
              <div className="flex gap-2 sm:gap-2.5">
                <a href="#" className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-[#090051]/30 text-[#090051] hover:bg-[#090051] hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-md hover:shadow-[#090051]/20" aria-label="Facebook">
                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-[#090051]/30 text-[#090051] hover:bg-[#090051] hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-md hover:shadow-[#090051]/20" aria-label="LinkedIn">
                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-[#090051]/30 text-[#090051] hover:bg-[#090051] hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-md hover:shadow-[#090051]/20" aria-label="YouTube">
                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
                <a href="#" className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-[#090051]/30 text-[#090051] hover:bg-[#090051] hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-md hover:shadow-[#090051]/20" aria-label="Instagram">
                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a href="#" className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-[#090051]/30 text-[#090051] hover:bg-[#090051] hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-md hover:shadow-[#090051]/20" aria-label="Telegram">
                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                </a>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px]">
              <a href="#" className="text-[#090051]/50 hover:text-[#090051] transition-colors font-medium relative group/link">
                Privacy
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
              </a>
              <span className="text-[#090051]/20">|</span>
              <a href="#" className="text-[#090051]/50 hover:text-[#090051] transition-colors font-medium relative group/link">
                Accessibility
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
              </a>
              <span className="text-[#090051]/20">|</span>
              <a href="#" className="text-[#090051]/50 hover:text-[#090051] transition-colors font-medium relative group/link">
                Terms
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
              </a>
              <span className="text-[#090051]/20">|</span>
              <a href="#" className="text-[#090051]/50 hover:text-[#090051] transition-colors font-medium relative group/link">
                Cookies
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
              </a>
              <span className="text-[#090051]/20">|</span>
              <a href="#" className="text-[#090051]/50 hover:text-[#090051] transition-colors font-medium relative group/link">
                Sitemap
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#090051]/30 group-hover/link:w-full transition-all duration-300"></span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== ROW 4: COPYRIGHT ===== */}
      <div className="bg-gradient-to-r from-[#090051] via-[#16127a] to-[#24106b] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-5 py-3 sm:py-3.5">
          <p className="text-white/80 text-[10px] sm:text-[11px] text-center tracking-wide font-light">
            &copy; 2026 University of Gondar - Institute of Technology. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}