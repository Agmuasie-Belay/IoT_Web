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
   <footer className="w-full font-sans bg-[#f2f5f5] text-white">
  {/* Main Footer */}
  <div className="max-w-7xl mx-auto px-6 py-12">
    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 lg:gap-12">

      {/* Brand */}
      <div className="md:w-1/4 space-y-3">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="University Logo"
            className="h-12 w-auto object-contain bg-white/10 p-1 rounded"
          />

          <div>
            <span className="block text-[12px] font-bold tracking-[0.14em] text-yellow-400 uppercase">
              University of Gondar
            </span>

            <h2 className="text-xl font-bold text-[#062585] leading-tight">
              Institute of Technology
            </h2>
          </div>
        </Link>

        <p className="text-sm text-[#222] font-semibold leading-tight">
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
                className={`flex h-9 w-9 items-center justify-center rounded-full border bg-white transition-colors duration-300 hover:text-white ${colorClass}`}
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row flex-wrap flex-1 justify-between gap-8">

        {footerGroups.map((group) => (
          <div key={group.title} className="min-w-[250px]">

            <h3 className="text-base font-bold uppercase tracking-wider text-[#062585] mb-3 pb-1 border-b-2 border-[#062585]/30">
              {group.title}
            </h3>

            <ul className="space-y-2 text-sm">
              {group.links.map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="font-semibold text-[#062585] text-[14px] transition-colors duration-300 hover:text-[#FDB813] hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

          </div>
        ))}

        {/* Contact */}
        <div className="min-w-[220px]">

          <h3 className="text-base font-bold uppercase tracking-wider text-[#062585] mb-3 pb-1 border-b-2 border-[#4169E1]/30">
            Contact & Location
          </h3>

          <ul className="space-y-3 text-sm font-semibold text-[#062585] text-[14px]">

            <li className="flex items-center gap-1.5">
              <MapPin
                size={16}
                className="text-[#B26F2D] shrink-0"
              />
              <span>
                Fasil Campus, University of Gondar,<br/> Gondar, Ethiopia,<br/> P.O.Box 196, Gondar, Ethiopia
              </span>
            </li>

            <li className="flex items-center gap-1.5">
              <Mail
                size={16}
                className="text-blue-900 shrink-0"
              />
              <a
                href="mailto:institute.iot@uog.edu.et"
                className="transition-colors duration-300 hover:text-[#FDB813] hover:underline"
              >
                institute.iot@uog.edu.et
              </a>
            </li>

            <li className="flex items-center gap-1.5">
              <Phone
                size={16}
                className="text-blue-900 shrink-0"
              />
              <a
                href="tel:+251581141232"
                className="transition-colors duration-300 hover:text-[#FDB813] hover:underline"
              >
                +251 581 14 1232
              </a>
            </li>

          </ul>
        </div>

      </div>
    </div>
  </div>

  {/* Copyright */}
  <div className="text-orange-300 font-semibold bg-blue-950" >
    <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">

      <p>
        © {new Date().getFullYear()} University of Gondar Institute of Technology.
        All Rights Reserved.
      </p>

      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <a
          href="#"
          className="transition-colors duration-300 hover:text-[#FDB813]"
        >
          Campus Map
        </a>

        <a
          href="#"
          className="transition-colors duration-300 hover:text-[#FDB813]"
        >
          Privacy Policy
        </a>

        <a
          href="#"
          className="transition-colors duration-300 hover:text-[#FDB813]"
        >
          Accessibility
        </a>

        <a
          href="#"
          className="transition-colors duration-300 hover:text-[#FDB813]"
        >
          Terms of Use
        </a>
      </div>

    </div>
  </div>
</footer>
  );
}