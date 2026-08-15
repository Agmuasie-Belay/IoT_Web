// src/components/faculty_and_research/DepartmentContact.jsx
import React from 'react';
import { 
  Building, Users, Phone, Mail, MapPin, Clock, User, 
  Send, MessageSquare, Award, BookOpen, Globe,
  ChevronRight, Sparkles
} from 'lucide-react';
import ContactForm from '../contact/ContactForm';
import CampusMap from '../contact/CampusMap';
import bgImage from "../../assets/img/campus/iot-campus.jpg";

// Social Media SVG Icons
const SocialIcon = ({ platform, className }) => {
  const icons = {
    facebook: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    twitter: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    linkedin: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    youtube: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    instagram: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
      </svg>
    ),
  };
  return icons[platform] || null;
};

const socialConfig = {
  facebook: { color: 'hover:bg-[#1877f2]', label: 'Facebook' },
  twitter: { color: 'hover:bg-[#000000]', label: 'Twitter' },
  linkedin: { color: 'hover:bg-[#0a66c2]', label: 'LinkedIn' },
  youtube: { color: 'hover:bg-[#ff0000]', label: 'YouTube' },
  instagram: { color: 'hover:bg-gradient-to-br from-[#405de6] via-[#e1306c] to-[#f77737]', label: 'Instagram' },
};

export default function DepartmentContact({ department }) {
  if (!department) return <div className="min-h-screen flex items-center justify-center"><p className="text-lg text-gray-600">Department not found</p></div>;

  const contact = department.contact || {};
  const stats = department.stats || {};
  const social = contact.social || {};

  const socialPlatforms = [
    { id: 'facebook', url: social.facebook },
    { id: 'twitter', url: social.twitter },
    { id: 'linkedin', url: social.linkedin },
    { id: 'youtube', url: social.youtube },
    { id: 'instagram', url: social.instagram },
  ].filter(p => p.url);

  return (
    <div className="w-full bg-gray-50">
      
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0A3860] via-[#0F4C81] to-[#1A6BA8] text-white py-16 md:py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url('${bgImage}')` }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm mb-5">
              <Sparkles size={14} /><span>Get in Touch</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">{department.shortName || department.name}</h1>
            <p className="mt-4 text-blue-100 text-base md:text-lg">Have questions? Reach out for inquiries about programs, research, admissions, and collaborations.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm transition">
                <Phone size={14} /> {contact.phone || '+251-58-111-0000'}
              </a>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm transition">
                <Mail size={14} /> {contact.email || 'department@uog.edu.et'}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Stats - Removed to avoid override */}
        {/* Main Grid - Content starts directly */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="p-6 md:p-8">
                <ContactForm department={department} />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 hover:shadow-2xl transition">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                <Building size={18} className="text-[#0F4C81]" />
                <h4 className="font-semibold text-gray-800">Contact Info</h4>
              </div>
              <div className="space-y-3.5">
                <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition">
                  <MapPin size={16} className="text-[#0F4C81] flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{contact.address || 'University of Gondar, Ethiopia'}</span>
                </div>
                <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition">
                  <Phone size={16} className="text-[#0F4C81] flex-shrink-0 mt-0.5" />
                  <a href={`tel:${contact.phone}`} className="text-sm text-[#0F4C81] hover:underline font-medium">{contact.phone || '+251-58-111-0000'}</a>
                </div>
                <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition">
                  <Mail size={16} className="text-[#0F4C81] flex-shrink-0 mt-0.5" />
                  <a href={`mailto:${contact.email}`} className="text-sm text-[#0F4C81] hover:underline break-all">{contact.email || 'department@uog.edu.et'}</a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 hover:shadow-2xl transition">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                <Clock size={18} className="text-[#0F4C81]" />
                <h4 className="font-semibold text-gray-800">Office Hours</h4>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-gray-50 text-sm">
                  <span className="text-gray-600">Mon - Fri</span>
                  <span className="font-medium text-gray-800">8:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-50 text-sm">
                  <span className="text-gray-600">Saturday</span>
                  <span className="font-medium text-gray-800">9:00 AM - 1:00 PM</span>
                </div>
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-400">Sunday</span>
                  <span className="text-gray-400">Closed</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 hover:shadow-2xl transition">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                <User size={18} className="text-[#0F4C81]" />
                <h4 className="font-semibold text-gray-800">Department Head</h4>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#1A6BA8] text-white flex items-center justify-center text-xl font-bold flex-shrink-0 shadow-md">
                  {contact.departmentHead?.charAt(0) || 'H'}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{contact.departmentHead || 'Department Head'}</p>
                  <p className="text-xs text-gray-500">Head of Department</p>
                  <a href={`mailto:${contact.email}`} className="text-xs text-[#0F4C81] hover:underline">{contact.email || 'department@uog.edu.et'}</a>
                </div>
              </div>
            </div>

            {socialPlatforms.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 hover:shadow-2xl transition">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                  <Globe size={18} className="text-[#0F4C81]" />
                  <h4 className="font-semibold text-gray-800">Follow Us</h4>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {socialPlatforms.map((platform) => (
                    <a key={platform.id} href={platform.url} target="_blank" rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center transition-all duration-300 ${socialConfig[platform.id]?.color} hover:text-white hover:scale-110 hover:shadow-lg`}
                      aria-label={socialConfig[platform.id]?.label || platform.id}>
                      <SocialIcon platform={platform.id} className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Staff */}
        {contact.staffContacts && contact.staffContacts.length > 0 && (
          <div className="mt-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Staff Contacts</h2>
              <p className="text-gray-500 mt-2">Reach out to our faculty and staff directly</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contact.staffContacts.slice(0, 4).map((staff) => (
                <div key={staff.id} className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 hover:shadow-xl transition hover:-translate-y-1 group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#1A6BA8] text-white flex items-center justify-center text-lg font-bold flex-shrink-0">
                      {staff.name?.charAt(0) || 'S'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm">{staff.name}</p>
                      <p className="text-xs text-gray-500">{staff.title}</p>
                      <div className="flex flex-wrap gap-3 mt-1 text-xs">
                        <a href={`mailto:${staff.email}`} className="text-[#0F4C81] hover:underline flex items-center gap-1"><Mail size={12} /> Email</a>
                        <a href={`tel:${staff.phone}`} className="text-gray-600 hover:text-[#0F4C81] flex items-center gap-1"><Phone size={12} /> Call</a>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-gray-300 group-hover:text-[#0F4C81] group-hover:translate-x-1 transition" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Map */}
        <div className="mt-12 pb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Find Us on Campus</h2>
            <p className="text-gray-500 mt-2">Visit our department at the Institute of Technology</p>
          </div>
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition">
            <CampusMap department={department} />
          </div>
        </div>

      </div>
    </div>
  );
}