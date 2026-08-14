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
  Route,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import AtseFasil from "../assets//video/Atsefasil.mp4";
import FasilLib from "../assets//video/FasilLibWork.mp4";
import posterImage from "../assets/img/campus/iot-campus.jpg";
import { video } from "framer-motion/client";
import NewsRoom from "../components/home/NewsRoom";
import ResearchHome from "../components/home/ResearchHome";
import AcademicPrograms from "../components/home/AcademicPrograms";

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
      <NewsRoom /> 
      <ResearchHome />
      <AcademicPrograms />      
      {/* CTA */}
      <section className="bg-[#0F4C81] text-white text-center py-[100px] px-5">
        <div className="max-w-[1250px] mx-auto">
          <h2 className="text-4xl font-bold mb-[20px] text-yellow-400">
            Shape Your Future with the Institute of Technology
          </h2>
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