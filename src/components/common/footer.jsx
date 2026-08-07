import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Mail, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTelegramPlane, FaYoutube } from "react-icons/fa";

import logo from "/src/assets/logo.png";

const footerGroups = [
  {
    title: "Students",
    links: [
      ["Student Services", "/student-academics/student-service"],
      ["Student Resources", "/student-academics"],
      ["Academic Calendar", "/academic-calendar"],
      ["Student Handbook", "/handbook"],
    ],
  },
  {
    title: "Research",
    links: [
      ["Faculty Directory", "/faculty-research/faculty"],
      ["Research Labs & Centers", "/faculty-research/researchlabs-centers"],
      ["Innovation Hub", "/faculty-research/innovation-hub"],
      ["Publications", "/faculty-research/publication-and-repository"],
    ],
  },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/UniversityofGondar",
    icon: FaFacebookF,
    colorClass: "border-[#1877F2] text-[#1877F2] hover:bg-[#1877F2]",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@UniversityofGondar",
    icon: FaYoutube,
    colorClass: "border-[#FF0000] text-[#FF0000] hover:bg-[#FF0000]",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/school/university-of-gondar/",
    icon: FaLinkedinIn,
    colorClass: "border-[#0A66C2] text-[#0A66C2] hover:bg-[#0A66C2]",
  },
  {
    label: "Telegram",
    href: "https://t.me/UniversityofGondar",
    icon: FaTelegramPlane,
    colorClass: "border-[#0088CC] text-[#0088CC] hover:bg-[#0088CC] hover:border-[#fff]",
  },
];

export default function Footer() {
  return (
    <footer className="w-full font-['Source_Sans_3',sans-serif] bg-[#f0f0f0] text-[#2e0e0e]">
      <div className="max-w-7xl mx-auto px-6 py-8 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          <div className="lg:col-span-2 space-y-4 pr-0 lg:pr-6">
            <Link to="/" className="flex items-center gap-3.5 group">
              <img
                src={logo}
                alt="University Logo"
                className="h-20 w-auto object-contain bg-white/10 p-1.5 rounded"
              />
              <div>
                <span className="block text-[11px] font-bold tracking-[0.14em] text-yellow-400 uppercase">
                  University of Gondar
                </span>
                <span className="text-1.01rem text-industrial  font-bold uppercase tracking-tight text-blue-700 leading-tight">
                  Institute of Technology
                </span>
              </div>
            </Link>

            <p className="text-[16px] leading-relaxed text-[#222222] max-w-md pt-2">
              Advancing engineering education, research, and innovation for Ethiopia and beyond.
            </p>

            <div className="flex items-center gap-3 pt-2" aria-label="Social media links">
              {socialLinks.map(({ label, href, icon: Icon, colorClass }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit our ${label} page`}
                  className={`p-2.5 rounded-full bg-[#3d3b37] text-[#e0e0e0] transition-all duration-200 hover:bg-[#8C1515] hover:text-white ${colorClass}`}
                >
                  <Icon size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[14px] font-bold uppercase tracking-wider text-[#0D47A1] mb-4 border-b border-[#43423e] pb-2">
              Students
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#0D47A1]">
              {footerGroups[0].links.map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="hover:text-[#FFD54F] hover:underline transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-bold uppercase tracking-wider text-[#0D47A1] mb-4 border-b border-[#43423e] pb-2">
              Research
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#0D47A1]">
              {footerGroups[1].links.map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="hover:text-[#FFD54F] hover:underline transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-bold uppercase tracking-wider text-[#0D47A1] mb-4 border-b border-[#43423e] pb-2">
              Contact & Location
            </h4>
            <ul className="space-y-3.5 text-[14px] text-[#0D47A1]">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#0D47A1] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  Fasil Campus, University of Gondar<br />
                  Gondar, Ethiopia<br />
                  P.O. Box 196, Gondar, Ethiopia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#0D47A1] shrink-0" />
                <a
                  href="mailto:institute.iot@uog.edu.et"
                  className="hover:text-[#FFD54F] hover:underline transition-colors"
                >
                  institute.iot@uog.edu.et
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#0D47A1] shrink-0" />
                <a
                  href="tel:+251581141232"
                  className="hover:text-[#FFD54F] hover:underline transition-colors"
                >
                  +251 581 14 1232
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-[#0D47A1] py-5 text-[13px] text-[#a6a5a0] border-t border-[#383733]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <p className="font-semibold text-white">
              University of Gondar Institute of Technology © {new Date().getFullYear()}
            </p>
            <p className="text-[#FFD54F] text-[12px] mt-0.5">
              Gondar, Amhara Region, Ethiopia. All Rights Reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-[12px] font-medium text-[#c6c5c0]">
            <a href="#" className="hover:text-white hover:underline transition-colors">
              Campus Map
            </a>
            <a href="#" className="hover:text-white hover:underline transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white hover:underline transition-colors">
              Terms of Use
            </a>
            <a href="#" className="hover:text-white hover:underline transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}