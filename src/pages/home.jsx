import {
  CalendarDays,
  Newspaper,
  Bell,
  GraduationCap,
  BookOpen,
  Microscope,
  Users,
  Building2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import AtseFasil from "../assets//video/Atsefasil.mp4";
import FasilLib from "../assets//video/FasilLibWork.mp4";
import posterImage from "../assets/img/campus/iot-campus.jpg";
import { video } from "framer-motion/client";
const news = [
  { title: "Institute Launches AI and Robotics Laboratory", date: "July 15, 2026", link: "/news-and-events/digital-transformation" },
  { title: "Applications Open for Postgraduate Programs", date: "July 10, 2026", link: "/news-and-events/digital-transformation" },
  { title: "University of Gondar Hosts IEEE Workshop", date: "July 5, 2026", link: "/news-and-events/digital-transformation" },
];

const events = [
  { title: "IEEE International Conference", date: "August 12, 2026" },
  { title: "Freshman Orientation", date: "September 1, 2026" },
  { title: "Research Symposium", date: "September 15, 2026" },
];

const announcements = [
  "Scholarship Applications Open",
  "Semester Registration Begins",
  "Staff Recruitment Notice",
];

const heroSlides = [
  {
    title: "Excellence in Engineering",
    subtitle: "University of Gondar Institute of Technology",
    description:
      "Shaping the future through world-class education, research, and innovation for sustainable development.",
    cta: "Explore Programs",
    ctaLink: "#programs",
    video: FasilLib,
    poster: "/images/hero-campus-poster.jpg",
  },
  {
    title: "Cutting-Edge Research",
    subtitle: "Innovation Hub",
    description:
      "From AI and robotics to sustainable energy — our labs are solving tomorrow's challenges today.",
    cta: "Our Research",
    ctaLink: "#research",
    video: AtseFasil,
    poster: "/images/hero-research-poster.jpg",
  },
  {
    title: "A Vibrant Student Community",
    subtitle: "6,000+ Students · 7 Departments",
    description:
      "Building careers and friendships that last a lifetime in a diverse and inclusive environment.",
    cta: "Student Life",
    ctaLink: "#life",
    video: "/videos/hero-students.mp4",
    poster: "/images/hero-students-poster.jpg",
  },
  {
    title: "Innovation for Ethiopia",
    subtitle: "National Impact",
    description:
      "Partnering with industry and government to drive technological advancement and national development.",
    cta: "Partnerships",
    ctaLink: "#partners",
    video: "/videos/hero-community.mp4",
    poster: "/images/hero-community-poster.jpg",
  },
];

function VideoHero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const videoRefs = useRef([]);
  const timerRef = useRef(null);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  const goToSlide = useCallback((index) => {
    setCurrent(index);
  }, []);

  // Auto-advance every 8 seconds
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(nextSlide, 8000);
    return () => clearInterval(timerRef.current);
  }, [isPaused, nextSlide]);

  // Play/pause videos based on active slide
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === current) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [current]);

  return (
    <section
      className="relative w-full h-[85vh] min-h-[520px] max-h-[800px] overflow-hidden bg-neutral-950"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      <div className="relative w-full h-full">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-[900ms] ease-out ${
              index === current
                ? "opacity-100 visible z-[1]"
                : "opacity-0 invisible z-0"
            }`}
          >
            {/* Background Video */}
            <video
              ref={(el) => (videoRefs.current[index] = el)}
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              poster={posterImage}
            >
            <source src={slide.video} type="video/mp4" />
            </video>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/45 to-black/55 z-[1]" />
            {/* Content */}
            <div className="relative z-[2] h-full flex flex-col justify-center items-center text-center px-6 max-w-3xl mx-auto ">
              <span className="text-sm font-medium tracking-[0.08em] font-900 uppercase opacity-85 mb-3 text-white drop-shadow-md">
                {slide.subtitle}
              </span>
              <h1 className="text-yellow-400 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-900 leading-tight mb-4 drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="text-white text-base sm:text-lg md:text-xl leading-relaxed opacity-90 max-w-2xl mb-7 drop-shadow-md">
                {slide.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <a
                  href={slide.ctaLink}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-800 text-white font-medium text-sm hover:bg-neutral-900 transition-colors"
                >
                  {slide.cta}
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#apply"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-yellow-400 rounded-lg border border-yellow-800/30 text-blue-800 font-medium text-sm hover:bg-white/10 transition-colors backdrop-blur-sm"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute top-1/2 -translate-y-1/2 left-3 sm:left-6 z-[3] w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/25 text-white flex items-center justify-center backdrop-blur-sm hover:bg-white/25 hover:scale-105 transition-all"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute top-1/2 -translate-y-1/2 right-3 sm:right-6 z-[3] w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/25 text-white flex items-center justify-center backdrop-blur-sm hover:bg-white/25 hover:scale-105 transition-all"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 sm:bottom-7 left-1/2 -translate-x-1/2 z-[3] flex gap-2.5">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-250 ${
              index === current
                ? "bg-white scale-125"
                : "bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* Slide Counter Badge */}
      <div className="absolute top-5 right-5 z-[3] flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-black/45 text-white text-xs font-medium backdrop-blur-sm">
        <Play size={14} />
        <span>
          {current + 1} / {heroSlides.length}
        </span>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      {/* Stanford-style Video Hero */}
      <VideoHero />

      {/* Institute Overview */}
      <section className="py-[72px] px-6">
        <div className="max-w-[1250px] mx-auto">
          <h2 className="text-center text-4xl font-bold text-[#0F4C81] mb-[18px]">Institute Overview</h2>
          <p className="text-center max-w-[780px] mx-auto text-[#52708A] text-base leading-[1.75]">
            The Institute of Technology at the University of Gondar is dedicated
            to producing competent engineers, conducting impactful research,
            fostering innovation, and serving society through quality education
            and technological advancement.
          </p>
        </div>
      </section>

      {/* News, Events, Announcements */}
      <section className="py-[72px] px-6 bg-[#EAF1F7]">
        <div className="max-w-[1250px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          <div className="bg-white p-[28px] rounded-[12px] border border-[rgba(15,76,129,0.2)] shadow-[0_6px_20px_rgba(0,0,0,0.05)] hover:translate-y-[-4px] transition-transform">
            <h3 className="flex items-center gap-[10px] mb-[20px] text-[#0F4C81]">
              <Newspaper size={20} />
              Latest News
            </h3>
            {news.map((item, index) => (
              <Link
                key={index}
                to={item.link || "/news-and-events/digital-transformation"}
                className={`block py-[15px] ${index < news.length - 1 ? 'border-b border-[#eee]' : ''}`}
              >
                <h4 className="font-semibold text-[#0F4C81] mb-[6px]">{item.title}</h4>
                <small className="text-[#52708A]">{item.date}</small>
              </Link>
            ))}
          </div>

          <div className="bg-white p-[28px] rounded-[12px] border border-[rgba(15,76,129,0.2)] shadow-[0_6px_20px_rgba(0,0,0,0.05)] hover:translate-y-[-4px] transition-transform">
            <h3 className="flex items-center gap-[10px] mb-[20px] text-[#0F4C81]">
              <CalendarDays size={20} />
              Upcoming Events
            </h3>
            {events.map((item, index) => (
              <div key={index} className={`py-[15px] ${index < events.length - 1 ? 'border-b border-[#eee]' : ''}`}>
                <h4 className="font-semibold text-[#0F4C81] mb-[6px]">{item.title}</h4>
                <small className="text-[#52708A]">{item.date}</small>
              </div>
            ))}
          </div>

          <div className="bg-white p-[28px] rounded-[12px] border border-[rgba(15,76,129,0.2)] shadow-[0_6px_20px_rgba(0,0,0,0.05)] hover:translate-y-[-4px] transition-transform">
            <h3 className="flex items-center gap-[10px] mb-[20px] text-[#0F4C81]">
              <Bell size={20} />
              Announcements
            </h3>
            {announcements.map((item, index) => (
              <div key={index} className={`py-[15px] ${index < announcements.length - 1 ? 'border-b border-[#eee]' : ''}`}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="py-[72px] px-6 bg-[#EAF1F7]">
        <div className="max-w-[1250px] mx-auto">
          <h2 className="text-center text-4xl font-bold text-[#0F4C81] mb-[18px]">Academic Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
            <div className="bg-white p-[28px] rounded-[12px] border border-[rgba(15,76,129,0.2)] shadow-[0_6px_20px_rgba(0,0,0,0.05)] hover:translate-y-[-4px] transition-transform">
              <GraduationCap size={42} className="text-[#0F4C81] mb-4" />
              <h3 className="text-[#0F4C81] font-bold mb-[10px]">Undergraduate Programs</h3>
              <p className="text-[#52708A]">Engineering and Computing undergraduate degree programs.</p>
            </div>
            <div className="bg-white p-[28px] rounded-[12px] border border-[rgba(15,76,129,0.2)] shadow-[0_6px_20px_rgba(0,0,0,0.05)] hover:translate-y-[-4px] transition-transform">
              <BookOpen size={42} className="text-[#0F4C81] mb-4" />
              <h3 className="text-[#0F4C81] font-bold mb-[10px]">Postgraduate Programs</h3>
              <p className="text-[#52708A]">Master's and PhD programs supporting advanced research.</p>
            </div>
            <div className="bg-white p-[28px] rounded-[12px] border border-[rgba(15,76,129,0.2)] shadow-[0_6px_20px_rgba(0,0,0,0.05)] hover:translate-y-[-4px] transition-transform">
              <Microscope size={42} className="text-[#0F4C81] mb-4" />
              <h3 className="text-[#0F4C81] font-bold mb-[10px]">Research</h3>
              <p className="text-[#52708A]">
                Innovative multidisciplinary research addressing national and
                global challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-[72px] px-6">
        <div className="max-w-[1250px] mx-auto">
          <h2 className="text-center text-4xl font-bold text-[#0F4C81] mb-[40px]">Institute at a Glance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]">
            <div className="bg-white rounded-[12px] p-[28px] text-center border border-[rgba(15,76,129,0.2)] shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
              <Building2 size={40} className="text-[#0F4C81] mx-auto mb-[15px]" />
              <h2 className="text-4xl font-bold text-[#0F4C81]">7</h2>
              <p className="text-[#52708A]">Departments</p>
            </div>
            <div className="bg-white rounded-[12px] p-[28px] text-center border border-[rgba(15,76,129,0.2)] shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
              <GraduationCap size={40} className="text-[#0F4C81] mx-auto mb-[15px]" />
              <h2 className="text-4xl font-bold text-[#0F4C81]">30+</h2>
              <p className="text-[#52708A]">Programs</p>
            </div>
            <div className="bg-white rounded-[12px] p-[28px] text-center border border-[rgba(15,76,129,0.2)] shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
              <Users size={40} className="text-[#0F4C81] mx-auto mb-[15px]" />
              <h2 className="text-4xl font-bold text-[#0F4C81]">6000+</h2>
              <p className="text-[#52708A]">Students</p>
            </div>
            <div className="bg-white rounded-[12px] p-[28px] text-center border border-[rgba(15,76,129,0.2)] shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
              <Microscope size={40} className="text-[#0F4C81] mx-auto mb-[15px]" />
              <h2 className="text-4xl font-bold text-[#0F4C81]">60+</h2>
              <p className="text-[#52708A]">Laboratories</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0F4C81] text-white text-center py-[100px] px-5">
        <div className="max-w-[1250px] mx-auto">
          <h2 className="text-4xl font-bold mb-[20px]">Shape Your Future with the Institute of Technology</h2>
          <p className="max-w-[700px] mx-auto mb-[35px] text-lg">
            Discover world-class education, research, and innovation at the
            University of Gondar.
          </p>
          <button className="inline-flex items-center gap-[10px] px-6 py-3 bg-[#0F4C81] border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-[#0F4C81] transition-colors">
            Apply Today <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </main>
  );
}