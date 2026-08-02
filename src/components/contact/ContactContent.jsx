import { useState, useEffect, useRef } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Search,
  X,
  Building,
  Users,
  GraduationCap,
  Handshake,
  FlaskConical,
  Clipboard,
  Menu,
  Send,
  MessageSquare,
  ChevronRight,
  ExternalLink,
  Globe,
  Compass,
  Heart,
  Sparkles,
  ArrowRight,
  Home,
  Info,
  MailOpen,
  Map,
  Share2,
  Briefcase,
  Award,
  Star,
  Zap
} from "lucide-react";
import { 
  departmentContacts, 
  quickContactCards,
  mainOffice,
  socialMediaLinks 
} from "../../data/contactData";

// Quick contact cards for the hero section
const quickContactItems = [
  {
    title: "Admissions",
    icon: GraduationCap,
    description: "Undergraduate & postgraduate admissions",
    color: "blue",
    bg: "bg-blue-500/20",
    hoverBg: "hover:bg-blue-500/30"
  },
  {
    title: "Director's Office",
    icon: Building,
    description: "Institute administration & leadership",
    color: "indigo",
    bg: "bg-indigo-500/20",
    hoverBg: "hover:bg-indigo-500/30"
  },
  {
    title: "Student Services",
    icon: Users,
    description: "Support, counseling & welfare",
    color: "green",
    bg: "bg-green-500/20",
    hoverBg: "hover:bg-green-500/30"
  },
  {
    title: "Partnerships",
    icon: Handshake,
    description: "Industry collaborations",
    color: "purple",
    bg: "bg-purple-500/20",
    hoverBg: "hover:bg-purple-500/30"
  },
];

export default function ContactContent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredDepartments, setFilteredDepartments] = useState(departmentContacts);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredNavItem, setHoveredNavItem] = useState(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu on outside click
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredDepartments(departmentContacts);
    } else {
      const filtered = departmentContacts.filter(dept =>
        dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.head.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredDepartments(filtered);
    }
  }, [searchTerm]);

  const clearSearch = () => {
    setSearchTerm('');
  };

  const IconMap = {
    'graduation-cap': GraduationCap,
    'building': Building,
    'clipboard': Clipboard,
    'users': Users,
    'flask': FlaskConical,
    'handshake': Handshake
  };

  const colorMap = {
    blue: 'border-blue-500 bg-blue-50',
    indigo: 'border-indigo-500 bg-indigo-50',
    purple: 'border-purple-500 bg-purple-50',
    green: 'border-green-500 bg-green-50',
    red: 'border-red-500 bg-red-50',
    teal: 'border-teal-500 bg-teal-50'
  };

  // Enhanced Navigation items with colors and icons
  const navItems = [
    { id: 'hero', label: 'Overview', icon: Compass, color: 'from-blue-500 to-blue-600', bg: 'bg-blue-50' },
    { id: 'quick-contact', label: 'Quick Contact', icon: Phone, color: 'from-green-500 to-green-600', bg: 'bg-green-50' },
    { id: 'contact-form', label: 'Send Message', icon: MailOpen, color: 'from-purple-500 to-purple-600', bg: 'bg-purple-50' },
    { id: 'map', label: 'Find Us', icon: MapPin, color: 'from-red-500 to-red-600', bg: 'bg-red-50' },
    { id: 'departments', label: 'Departments', icon: Briefcase, color: 'from-indigo-500 to-indigo-600', bg: 'bg-indigo-50' },
    { id: 'social-media', label: 'Follow Us', icon: Share2, color: 'from-pink-500 to-pink-600', bg: 'bg-pink-50' },
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen relative">
      
      {/* ===== HERO SECTION ===== */}
      <section id="hero" className="relative bg-gradient-to-br from-[#0A3D6B] via-[#0F4C81] to-[#1a6bb5] pt-16 pb-20 md:pt-20 md:pb-28 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FDB813] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-400 opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full"></div>
        
        {/* Floating sparkles */}
        <div className="absolute top-20 right-20 animate-pulse-slow">
          <Sparkles className="text-[#FDB813] opacity-30" size={40} />
        </div>
        <div className="absolute bottom-20 left-20 animate-pulse-slow delay-1000">
          <Sparkles className="text-[#FDB813] opacity-20" size={30} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FDB813]/20 rounded-full mb-6 backdrop-blur-sm border border-[#FDB813]/30 animate-float">
              <span className="w-2 h-2 bg-[#FDB813] rounded-full animate-pulse"></span>
              <span className="text-[#FDB813] text-sm font-semibold tracking-wide uppercase">
                We're Here to Help
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Let's Start a
              <span className="text-[#FDB813] block sm:inline"> Conversation</span>
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
              Whether you're a prospective student, researcher, industry partner, or visitor — 
              we're here to connect, collaborate, and support your journey.
            </p>
            
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/20 transition cursor-pointer group">
                <Phone size={16} className="text-[#FDB813] group-hover:scale-110 transition" />
                <span className="text-white text-sm">{mainOffice.phone}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/20 transition cursor-pointer group">
                <Mail size={16} className="text-[#FDB813] group-hover:scale-110 transition" />
                <span className="text-white text-sm">{mainOffice.email}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/20 transition cursor-pointer group">
                <MapPin size={16} className="text-[#FDB813] group-hover:scale-110 transition" />
                <span className="text-white text-sm">Gondar, Ethiopia</span>
              </div>
            </div>
          </div>

          {/* Quick Contact Cards in Hero */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16">
            {quickContactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div 
                  key={item.title} 
                  className={`group bg-white/10 backdrop-blur-sm rounded-2xl p-5 md:p-6 text-center border border-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-105 cursor-pointer`}
                  onClick={() => {
                    if (item.title === "Admissions") scrollToSection('contact-form');
                    else if (item.title === "Director's Office") scrollToSection('quick-contact');
                    else if (item.title === "Student Services") scrollToSection('contact-form');
                    else if (item.title === "Partnerships") scrollToSection('contact-form');
                  }}
                >
                  <div className={`w-14 h-14 rounded-xl ${item.bg} text-[#FDB813] flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition`}>
                    <Icon size={28} />
                  </div>
                  <h3 className="text-white font-semibold text-sm md:text-base">{item.title}</h3>
                  <p className="text-blue-200 text-xs md:text-sm mt-1 hidden lg:block">{item.description}</p>
                  <span className="inline-block mt-2 text-[#FDB813] text-xs opacity-0 group-hover:opacity-100 transition">
                    Connect Now →
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== MAIN CONTENT WITH SIDEBAR ===== */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ===== INTELLIGENT FIXED SIDEBAR (Desktop) ===== */}
          {/* Fixed sidebars block footer clicks. Wrapping in a container with pointer-events-none fixes this elegantly */}
          <div className="hidden lg:block fixed left-8 top-32 w-[240px] xl:w-[280px] z-40 pointer-events-none">
            <div 
              className={`
                pointer-events-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 p-4 transition-all duration-300 
                max-h-[calc(100vh-140px)] overflow-y-auto custom-scrollbar pr-2
                ${isScrolled ? 'shadow-2xl ring-1 ring-[#0F4C81]/10' : ''}
              `}
            >
              
              {/* Sidebar Header with animated gradient */}
              <div className="flex items-center gap-3 px-3 py-2.5 border-b border-gray-100 mb-3 bg-gradient-to-r from-[#0F4C81]/5 to-transparent rounded-xl">
                <div className="w-8 h-8 bg-gradient-to-br from-[#0F4C81] to-[#1a6bb5] rounded-lg flex items-center justify-center animate-pulse-slow">
                  <Zap size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0F4C81] text-sm">Quick Navigation</h3>
                  <p className="text-[10px] text-gray-400">Jump to any section</p>
                </div>
              </div>
              
              {/* Navigation Items with enhanced styling */}
              <nav className="space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  const isHovered = hoveredNavItem === item.id;
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      onMouseEnter={() => setHoveredNavItem(item.id)}
                      onMouseLeave={() => setHoveredNavItem(null)}
                      className={`w-full text-left px-3 py-2.5 transition-all duration-300 text-sm rounded-xl flex items-center gap-3 group relative overflow-hidden flex-shrink-0 ${
                        isActive
                          ? `bg-gradient-to-r ${item.color} text-white shadow-md`
                          : "text-gray-600 hover:bg-gray-50 hover:text-[#0F4C81]"
                      }`}
                    >
                      {/* Animated background on hover */}
                      {!isActive && (
                        <span className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></span>
                      )}
                      
                      {/* Icon with animated background */}
                      <div className={`relative z-10 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${
                        isActive 
                          ? 'bg-white/20 text-white' 
                          : `${item.bg} text-[#0F4C81] group-hover:scale-110`
                      }`}>
                        <Icon size={15} className="transition-transform duration-300" />
                      </div>
                      
                      <span className={`relative z-10 flex-1 font-medium ${isActive ? 'text-white' : ''}`}>
                        {item.label}
                      </span>
                      
                      {/* Active indicator */}
                      {isActive && (
                        <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                      )}
                      
                      {/* Hover arrow */}
                      {!isActive && isHovered && (
                        <ChevronRight size={14} className="relative z-10 text-[#0F4C81] animate-slide-right" />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Enhanced Support Card */}
              <div className="mt-4 pt-4 border-t border-gray-100 flex-shrink-0">
                <div className="relative text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl hover:shadow-lg transition-all duration-300 overflow-hidden group">
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C81]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-[#0F4C81]/10 flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                      <Heart className="text-[#0F4C81]" size={20} />
                    </div>
                    <p className="text-xs text-gray-500 mb-1">Need Assistance?</p>
                    <p className="text-sm font-bold text-[#0F4C81]">We're Here for You</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">24/7 Support Available</p>
                    <button 
                      onClick={() => scrollToSection('contact-form')}
                      className="mt-2 text-xs text-white bg-gradient-to-r from-[#0F4C81] to-[#1a6bb5] px-4 py-1.5 rounded-full hover:shadow-lg transition-all duration-300 inline-flex items-center gap-1 group-hover:scale-105"
                    >
                      Contact Now <ArrowRight size={12} className="group-hover:translate-x-0.5 transition" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== ENHANCED MOBILE STICKY NAVIGATION ===== */}
          <div className="lg:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 -mx-4 px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-[#0F4C81] to-[#1a6bb5] rounded-xl flex items-center justify-center shadow-md">
                  <Zap size={18} className="text-white" />
                </div>
                <div>
                  <span className="font-bold text-[#0F4C81] text-sm block">Contact</span>
                  <span className="text-[10px] text-gray-400">Institute of Technology</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* Mobile search toggle - quick search on mobile */}
                <button 
                  onClick={() => {
                    const searchInput = document.getElementById('mobile-search-input');
                    if (searchInput) {
                      searchInput.focus();
                    }
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition lg:hidden"
                >
                  <Search size={18} className="text-[#0F4C81]" />
                </button>
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className={`p-2 hover:bg-gray-100 rounded-lg transition-all duration-300 ${
                    isMobileMenuOpen ? 'bg-[#0F4C81]/10' : ''
                  }`}
                >
                  <Menu size={22} className="text-[#0F4C81]" />
                </button>
              </div>
            </div>
            
            {/* Mobile Menu with enhanced styling */}
            <div 
              ref={mobileMenuRef}
              className={`mt-3 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 ${
                isMobileMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              {/* Mobile Search Bar - Always visible in menu */}
              <div className="p-4 border-b border-gray-100 bg-gray-50">
                <div className="relative">
                  <input
                    id="mobile-search-input"
                    type="text"
                    placeholder="Search departments..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2.5 pl-10 pr-8 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-transparent transition bg-white text-sm"
                  />
                  <Search className="absolute left-3 top-3 text-gray-400" size={16} />
                  {searchTerm && (
                    <button
                      onClick={clearSearch}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
                {searchTerm && (
                  <div className="mt-1.5 text-xs text-gray-500">
                    Found {filteredDepartments.length} department{filteredDepartments.length !== 1 ? 's' : ''}
                  </div>
                )}
              </div>

              {/* Navigation items */}
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-4 py-3.5 transition duration-200 text-sm flex items-center gap-3 border-b border-gray-50 last:border-0 ${
                      isActive
                        ? `bg-gradient-to-r ${item.color} text-white`
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isActive ? 'bg-white/20' : item.bg
                    }`}>
                      <Icon size={16} className={isActive ? 'text-white' : 'text-[#0F4C81]'} />
                    </div>
                    <span className="flex-1 font-medium">{item.label}</span>
                    {isActive && (
                      <ChevronRight size={16} className="text-white" />
                    )}
                  </button>
                );
              })}
              
              {/* Mobile Support Card */}
              <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0F4C81]/10 flex items-center justify-center flex-shrink-0">
                    <Heart size={18} className="text-[#0F4C81]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-[#0F4C81]">Need Help?</p>
                    <p className="text-xs text-gray-500">We're here for you 24/7</p>
                  </div>
                  <button 
                    onClick={() => scrollToSection('contact-form')}
                    className="text-xs text-white bg-[#0F4C81] px-4 py-2 rounded-full hover:bg-[#1a6bb5] transition"
                  >
                    Contact
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ===== MAIN CONTENT ===== */}
          {/* Adjusted: pb-44 ensures deep space before footer; lg:mr-8 for space around sidebar */}
          <main className="lg:ml-[280px] xl:ml-[320px] py-8 md:py-12 pb-44 lg:pb-52">
            
            {/* Quick Contact Section */}
            <section id="quick-contact" className="mb-16 scroll-mt-20">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="inline-block px-4 py-1.5 bg-[#FDB813]/10 text-[#FDB813] text-sm font-semibold tracking-wide uppercase rounded-full mb-3">
                  Quick Contact
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0F4C81]">
                  Connect With Us
                </h2>
                <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                  Reach out through any of our channels. We're here to assist you.
                </p>
              </div>

              {/* Main Office Info Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
                <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-[#0F4C81] transition-colors duration-300 flex items-center justify-center mb-3">
                    <MapPin size={22} className="text-[#0F4C81] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h4 className="font-semibold text-[#17324D] text-sm">Visit Us</h4>
                  <p className="text-gray-600 text-xs mt-1">{mainOffice.address}</p>
                </div>
                <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-[#0F4C81] transition-colors duration-300 flex items-center justify-center mb-3">
                    <Phone size={22} className="text-[#0F4C81] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h4 className="font-semibold text-[#17324D] text-sm">Call Us</h4>
                  <p className="text-gray-600 text-xs mt-1">{mainOffice.phone}</p>
                </div>
                <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-[#0F4C81] transition-colors duration-300 flex items-center justify-center mb-3">
                    <Mail size={22} className="text-[#0F4C81] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h4 className="font-semibold text-[#17324D] text-sm">Email Us</h4>
                  <p className="text-gray-600 text-xs mt-1 truncate">{mainOffice.email}</p>
                </div>
                <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-[#0F4C81] transition-colors duration-300 flex items-center justify-center mb-3">
                    <Clock size={22} className="text-[#0F4C81] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h4 className="font-semibold text-[#17324D] text-sm">Hours</h4>
                  <p className="text-gray-600 text-xs mt-1">{mainOffice.workingHours}</p>
                </div>
              </div>

              {/* Quick Contact Cards */}
              <div className="grid md:grid-cols-2 gap-6">
                {quickContactCards.map((card) => {
                  const Icon = IconMap[card.icon] || Building;
                  const colorClass = colorMap[card.color] || colorMap.blue;

                  return (
                    <div key={card.id} className={`group bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-l-4 ${colorClass}`}>
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl ${colorClass} group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="text-[#0F4C81]" size={22} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-[#17324D]">{card.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{card.description}</p>
                          <div className="mt-3 space-y-2 text-sm">
                            <div className="flex items-center gap-2 hover:text-[#0F4C81] transition">
                              <Mail size={14} className="text-gray-400 group-hover:text-[#0F4C81] transition" />
                              <a href={`mailto:${card.email}`} className="text-blue-600 hover:underline">
                                {card.email}
                              </a>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone size={14} className="text-gray-400 group-hover:text-[#0F4C81] transition" />
                              <span className="text-gray-700">{card.phone}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Contact Form Section */}
            <section id="contact-form" className="mb-16 bg-gradient-to-br from-gray-50 to-white rounded-3xl p-6 md:p-10 border border-gray-200 shadow-sm scroll-mt-20">
              <div className="text-center max-w-3xl mx-auto">
                <span className="inline-block px-4 py-1.5 bg-[#FDB813]/10 text-[#FDB813] text-sm font-semibold tracking-wide uppercase rounded-full mb-3">
                  Send a Message
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0F4C81]">
                  We'd Love to Connect
                </h2>
                <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                  Whether you're a student, visitor, partner, or researcher — we're ready to listen.
                </p>
              </div>

              <div className="max-w-3xl mx-auto mt-10">
                <form className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-transparent transition hover:border-[#0F4C81]"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-transparent transition hover:border-[#0F4C81]"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5 mt-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-transparent transition hover:border-[#0F4C81]"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        I am a <span className="text-red-500">*</span>
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-transparent transition hover:border-[#0F4C81]">
                        <option value="student">🎓 Student</option>
                        <option value="visitor">👤 Visitor</option>
                        <option value="partner">🤝 Industry Partner</option>
                        <option value="researcher">🔬 Researcher</option>
                        <option value="other">📌 Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-transparent transition hover:border-[#0F4C81]"
                      placeholder="What is this regarding?"
                    />
                  </div>
                  <div className="mt-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows="5"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-transparent resize-none transition hover:border-[#0F4C81]"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-6 w-full bg-gradient-to-r from-[#0F4C81] to-[#1a6bb5] text-white py-4 px-6 rounded-xl hover:shadow-xl hover:scale-[1.02] transition-all duration-300 font-semibold flex items-center justify-center gap-2 group"
                  >
                    <Send size={20} className="group-hover:translate-x-0.5 transition" />
                    Send Message
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
                  </button>
                </form>
              </div>
            </section>

            {/* Map Section */}
            <section id="map" className="mb-16 scroll-mt-20">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <span className="inline-block px-4 py-1.5 bg-[#FDB813]/10 text-[#FDB813] text-sm font-semibold tracking-wide uppercase rounded-full mb-3">
                  Location
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0F4C81]">
                  Find Our Campus
                </h2>
                <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                  Visit the Institute of Technology at the University of Gondar main campus.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative w-full h-[350px] md:h-[400px] rounded-2xl overflow-hidden bg-gray-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.8257497634234!2d37.4513696!3d12.6030427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1642d6e05dd5f8e9%3A0x7c7b8e7f8b5f8e9!2sUniversity%20of%20Gondar!5e0!3m2!1sen!2set!4v1700000000000!5m2!1sen!2set"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Institute of Technology Location"
                    className="rounded-2xl"
                  ></iframe>
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-4 flex items-center gap-3 animate-float">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F4C81] to-[#1a6bb5] flex items-center justify-center">
                      <MapPin size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#17324D] text-sm">Institute of Technology</p>
                      <p className="text-gray-600 text-xs">{mainOffice.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Details */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                <div className="flex items-center gap-4 bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-[#0F4C81] transition-colors duration-300 flex items-center justify-center flex-shrink-0">
                    <MapPin size={22} className="text-[#0F4C81] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#17324D] text-sm">Address</h4>
                    <p className="text-gray-600 text-xs">{mainOffice.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-[#0F4C81] transition-colors duration-300 flex items-center justify-center flex-shrink-0">
                    <Clock size={22} className="text-[#0F4C81] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#17324D] text-sm">Office Hours</h4>
                    <p className="text-gray-600 text-xs">{mainOffice.workingHours}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-[#0F4C81] transition-colors duration-300 flex items-center justify-center flex-shrink-0">
                    <Phone size={22} className="text-[#0F4C81] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#17324D] text-sm">Contact</h4>
                    <p className="text-gray-600 text-xs">{mainOffice.phone}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Department Contacts Section */}
            <section id="departments" className="mb-16 scroll-mt-20">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <div>
                  <span className="inline-block px-4 py-1.5 bg-[#FDB813]/10 text-[#FDB813] text-sm font-semibold tracking-wide uppercase rounded-full mb-3">
                    Departments
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#0F4C81]">
                    Our Departments
                  </h2>
                  <p className="mt-2 text-gray-600">
                    Connect with specific departments for specialized inquiries
                  </p>
                </div>

                {/* Search Bar - Always visible on desktop */}
                <div className="relative w-full md:w-80 flex-shrink-0 hidden md:block">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search departments..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full px-4 py-3 pl-12 pr-10 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-transparent transition hover:border-[#0F4C81]"
                    />
                    <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
                    {searchTerm && (
                      <button
                        onClick={clearSearch}
                        className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600 transition"
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>
                  {searchTerm && (
                    <div className="mt-2 text-sm text-gray-600">
                      Found {filteredDepartments.length} department{filteredDepartments.length !== 1 ? 's' : ''}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {filteredDepartments.length === 0 ? (
                  <div className="col-span-full text-center py-16 bg-gray-50 rounded-3xl">
                    <Building className="mx-auto text-gray-300" size={56} />
                    <p className="text-gray-500 mt-4">No departments found matching your search.</p>
                  </div>
                ) : (
                  filteredDepartments.map((dept) => (
                    <div key={dept.id} className="group bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-[#0F4C81]/10 rounded-xl group-hover:bg-[#0F4C81] transition-colors duration-300">
                          <Building className="text-[#0F4C81] group-hover:text-white transition-colors duration-300" size={22} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-[#17324D] group-hover:text-[#0F4C81] transition">{dept.name}</h4>
                          <p className="text-sm text-gray-500 mt-1">{dept.description}</p>
                          <div className="mt-3 space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <Mail size={14} className="text-[#0F4C81]" />
                              <a href={`mailto:${dept.email}`} className="text-blue-600 hover:underline">
                                {dept.email}
                              </a>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone size={14} className="text-[#0F4C81]" />
                              <span className="text-gray-700">{dept.phone}</span>
                            </div>
                            <div className="flex items-start gap-2">
                              <MapPin size={14} className="text-[#0F4C81] mt-0.5" />
                              <span className="text-gray-600 text-xs">{dept.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Social Media Section */}
            <section id="social-media" className="mb-8 scroll-mt-20">
              <div className="text-center max-w-3xl mx-auto">
                <span className="inline-block px-4 py-1.5 bg-[#FDB813]/10 text-[#FDB813] text-sm font-semibold tracking-wide uppercase rounded-full mb-3">
                  Stay Connected
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0F4C81]">
                  Follow Our Journey
                </h2>
                <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                  Join our community and stay updated with the latest news, events, and announcements.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-10">
                {socialMediaLinks.map((social) => {
                  const socialEmojis = {
                    facebook: '📘',
                    twitter: '🐦',
                    linkedin: '💼',
                    youtube: '📺',
                    instagram: '📸',
                    send: '✈️'
                  };
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white rounded-2xl border border-gray-200 p-6 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:bg-gradient-to-br hover:from-[#0F4C81] hover:to-[#1a6bb5]"
                    >
                      <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                        {socialEmojis[social.icon] || '🔗'}
                      </div>
                      <h4 className="font-semibold text-[#17324D] text-sm group-hover:text-white transition-colors duration-300">
                        {social.platform}
                      </h4>
                      <p className="text-xs text-gray-500 group-hover:text-blue-200 transition-colors duration-300">
                        {social.followers} followers
                      </p>
                      <span className="inline-block mt-2 text-[#0F4C81] group-hover:text-white opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <ExternalLink size={12} />
                      </span>
                    </a>
                  );
                })}
              </div>
            </section>

          </main>
        </div>
      </div>
      
      {/* ===== ADD THIS STYLES BLOCK IN YOUR GLOBAL CSS (or Tailwind Config) ===== */}
      <style>{`
        /* Custom Scrollbar for Sidebar */
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #94a3b8;
        }
      `}</style>
    </div>
  );
}