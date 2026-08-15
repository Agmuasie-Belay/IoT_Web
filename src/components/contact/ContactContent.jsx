// src/components/contact/ContactContent.jsx
import React, { useState, useEffect } from "react";
import { 
  Mail, Phone, MapPin, Building, Users, GraduationCap, 
  Handshake, FlaskConical, Clipboard, Search, X, Menu,
  Shield // ← ADD THIS IMPORT
} from "lucide-react";
import { 
  departmentContacts, quickContactCards, mainOffice, socialMediaLinks 
} from "../../data/contactData";
import SectionTitle from "../ui/layout/SectionTitle";
import QuickContactCard from "../ui/cards/QuickContactCard";
import MainOfficeInfo from "./MainOfficeInfo";
import DepartmentContactList from "./DepartmentContactList";
import SocialLinks from "./SocialLinks";
import ContactForm from "./ContactForm";
import CampusMap from "./CampusMap";
import bgImage from "../../assets/img/campus/iot-campus.jpg";

const contactMethods = [
  { title: "Main Office", icon: Building, description: "Institute administration and general inquiries" },
  { title: "Admissions", icon: GraduationCap, description: "Undergraduate and postgraduate admissions" },
  { title: "Student Services", icon: Users, description: "Student support, counseling, and welfare" },
  { title: "Partnerships", icon: Handshake, description: "Industry collaborations and partnerships" },
];

export default function ContactContent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredDepartments, setFilteredDepartments] = useState(departmentContacts);
  const [activeSection, setActiveSection] = useState('contact-methods');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  const clearSearch = () => setSearchTerm('');

  const navItems = [
    { id: 'contact-methods', label: 'Contact Methods' },
    { id: 'quick-contact', label: 'Quick Contact' },
    { id: 'contact-form', label: 'Contact Form' },
    { id: 'departments', label: 'Department Contacts' },
    { id: 'social-media', label: 'Social Media' },
    { id: 'campus-map', label: 'Campus Map' },
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex w-full min-h-screen bg-white">
      
      {/* ===== SIDEBAR - LEFT ===== */}
      <aside className="hidden lg:block w-[280px] min-h-screen border-r border-gray-200 bg-white flex-shrink-0">
        <div className="sticky top-24 p-6">
          <h3 className="text-lg font-bold text-blue-800 mb-6">Contact</h3>
          
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded text-sm transition-all duration-200 ${
                  activeSection === item.id
                    ? "border-l-4 border-blue-800 bg-blue-50 text-blue-900 font-medium"
                    : "text-gray-700 hover:bg-gray-50 hover:text-blue-800"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* ===== RIGHT COLUMN - FULL WIDTH ===== */}
      <div className="flex-1 w-full min-w-0">
        
        {/* Hero Section - Full Width */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 text-white w-full">
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url('${bgImage}')` }}></div>
          <div className="relative px-6 lg:px-8 py-16 md:py-20">
            <div className="max-w-4xl">
              <p className="uppercase tracking-[0.3em] text-yellow-400 font-semibold text-sm mb-3">Institute of Technology</p>
              <h1 className="text-4xl md:text-5xl lg:text-[40px] font-bold leading-[1.2] tracking-[-0.02em]">Get in Touch With Us</h1>
              <p className="mt-4 text-lg md:text-[18px] text-blue-100 leading-[1.75]">Connect with the University of Gondar Institute of Technology — reach out to our departments, leadership, and support services for inquiries, partnerships, and collaboration opportunities.</p>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden w-full p-4 border-b border-gray-200">
          <div className="flex flex-col gap-3">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search departments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 pr-10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F4C81] text-sm"
              />
              <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
              {searchTerm && (
                <button onClick={clearSearch} className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600">
                  <X size={18} />
                </button>
              )}
              {searchTerm && (
                <div className="mt-2 text-sm text-gray-600">Found {filteredDepartments.length} department{filteredDepartments.length !== 1 ? 's' : ''}</div>
              )}
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-full bg-white rounded-lg shadow-sm p-4 flex items-center justify-between border border-gray-200"
            >
              <span className="font-semibold text-[#0F4C81]">Contact Navigation</span>
              <Menu size={24} className="text-[#0F4C81]" />
            </button>
            
            {isMobileMenuOpen && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-4 py-3 transition text-sm ${
                      activeSection === item.id
                        ? "border-l-4 border-blue-800 bg-blue-50 text-blue-900 font-medium"
                        : "text-gray-700 hover:bg-gray-50 hover:text-blue-800"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ===== ALL CONTENT SECTIONS ===== */}
        <div className="px-6 lg:px-8 py-8 md:py-12 w-full">
          
          {/* Contact Methods */}
          <section id="contact-methods" className="mb-12 md:mb-16">
            <SectionTitle
              title="How Can We Help You?"
              subtitle="Reach out to the right office for your specific needs. We're here to assist with admissions, research, partnerships, and more."
              centered
            />
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6 mt-8 md:mt-10">
              {contactMethods.map(({ title, icon: Icon, description }) => (
                <div key={title} className="group bg-white rounded-2xl border border-gray-200 p-5 md:p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">
                  <div className="w-12 h-12 rounded-xl bg-[#0F4C81]/10 text-[#0F4C81] flex items-center justify-center mb-3 group-hover:scale-110 transition">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#17324D]">{title}</h3>
                  <p className="mt-1 text-sm text-gray-600 leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Contact */}
          <section id="quick-contact" className="mb-12 md:mb-16 bg-[#F7F9FC] p-6 md:p-8 rounded-2xl -mx-6 lg:-mx-8">
            <div className="px-6 lg:px-8">
              <SectionTitle
                title="Get in Touch"
                subtitle="Contact our main office or reach out to specific departments for specialized inquiries."
                centered
              />
              <div className="mt-6 md:mt-8">
                <MainOfficeInfo />
              </div>
              <div className="grid sm:grid-cols-2 gap-4 md:gap-6 mt-6 md:mt-8">
                {quickContactCards.map((card) => (
                  <QuickContactCard key={card.id} card={card} />
                ))}
              </div>
            </div>
          </section>

          {/* ============================================
              CONTACT FORM - WITH TEXT ABOVE
              ============================================ */}
          <section id="contact-form" className="mb-12 md:mb-16">
            <SectionTitle
              title="We'd Love to Hear From You"
              subtitle="Fill out the form below and we'll get back to you as soon as possible."
              centered
            />
            
            {/* ============================================
                TEXT: Who receives the form
                ============================================ */}
            <div className="mt-4 mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 md:p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0F4C81] text-white flex items-center justify-center flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">Your Inquiry Will Be Directed to the Appropriate Office</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Based on your selection in the "I am a" field, your message will be sent to the relevant department:
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                      <GraduationCap size={12} /> Student → Admissions Office
                    </span>
                    <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                      <Building size={12} /> Visitor → Main Office
                    </span>
                    <span className="inline-flex items-center gap-1 bg-teal-100 text-teal-800 px-2 py-1 rounded-full text-xs">
                      <Handshake size={12} /> Partner → Industry Partnerships
                    </span>
                    <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs">
                      <FlaskConical size={12} /> Researcher → Research & Innovation
                    </span>
                    <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                      📝 Other → Main Office
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    <Shield size={12} className="inline mr-1" />
                    Your information is secure and will only be used to respond to your inquiry.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 md:mt-8">
              <ContactForm />
            </div>
          </section>

          {/* Department Contacts */}
          <section id="departments" className="mb-12 md:mb-16 bg-[#F7F9FC] p-6 md:p-8 rounded-2xl -mx-6 lg:-mx-8">
            <div className="px-6 lg:px-8">
              <SectionTitle
                title="Department Contacts"
                subtitle="Connect with specific departments for specialized inquiries."
                centered
              />
              <div className="mt-6 md:mt-8">
                <DepartmentContactList departments={departmentContacts} />
              </div>
            </div>
          </section>

          {/* Social Media */}
          <section id="social-media" className="mb-12 md:mb-16">
            <SectionTitle
              title="Follow Us on Social Media"
              subtitle="Stay updated with the latest news, events, and announcements from the Institute of Technology."
              centered
            />
            <div className="mt-6 md:mt-8">
              <SocialLinks />
            </div>
          </section>

          {/* Campus Map */}
          <section id="campus-map" className="pt-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Find Us on Campus</h2>
              <p className="text-gray-600 mt-2">Visit the Institute of Technology at the University of Gondar</p>
            </div>
            <CampusMap />
          </section>

        </div>
      </div>
    </div>
  );
}