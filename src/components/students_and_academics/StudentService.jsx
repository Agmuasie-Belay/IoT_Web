import React from 'react';
import { ArrowRight } from 'lucide-react';
import stadiumImage from '../../assets/img/studentservice/Stadium.jpg';

export default function StudentServicesContent() {
  return (
    <div className="bg-white text-[#17324D] font-sans antialiased selection:bg-[#0F4C81] selection:text-white">
      
      {/* 1. Hero Section */}
      <section className="relative h-[650px] px-4 py-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=2000"
          className="absolute inset-0 w-full h-full object-cover"
          alt="University Campus" 
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <p className="uppercase tracking-[6px] text-gray-200 font-medium text-sm">
              University of Gondar
            </p>
            <h1 className="text-5xl lg:text-7xl font-bold text-white mt-4 tracking-tight">
              Student Services
            </h1>
            <p className="mt-8 max-w-3xl text-xl lg:text-2xl text-gray-200 leading-relaxed font-light">
              Living, learning and thriving through comprehensive academic support, 
              health services, innovation spaces, sports and student life.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Alternating Full-Width Image and Text Sections */}
      <div className="px-0 divide-y divide-gray-100">

        {/* Section 1: Dormitory (Image | Text) */}
        <section className="max-w-7xl mx-auto py-8 px-4 lg:px-4">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="overflow-hidden rounded-xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000"
                className="h-[500px] w-full object-cover transform hover:scale-105 transition duration-500"
                alt="Dormitory"
              />
            </div>
            <div>
              <p className="uppercase tracking-widest text-[#FDB813] text-sm font-bold">
                Residential Life
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mt-4 tracking-tight">
                Dormitory & Housing
              </h2>
              <p className="mt-8 text-xl text-gray-600 leading-relaxed font-light">
                Comfortable housing and living communities for undergraduate and postgraduate 
                students. Outfitted with high-speed internet, dedicated study lounges, 
                and round-the-clock safety and facilities management.
              </p>
              <a
                href="#"
                className="inline-flex items-center mt-10 text-[#0F4C81] font-semibold hover:text-[#FDB813] hover:underline group text-lg"
              >
                Learn More 
                <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition" />
              </a>
            </div>
          </div>
        </section>

        {/* Section 2: Cafeteria (Text | Image) */}
        <section className="max-w-7xl mx-auto py-8 px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <p className="uppercase tracking-widest text-[#FDB813] text-sm font-bold">
                Dining & Culinary
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mt-4 tracking-tight">
                Campus Cafeteria
              </h2>
              <p className="mt-8 text-xl text-gray-600 leading-relaxed font-light">
                Offering balanced meal plans, fresh ingredients, and varied options across 
                flexible hours. Built to fuel students through long academic days with nutritional 
                and dietary accommodation.
              </p>
              <a
                href="#"
                className="inline-flex items-center mt-10 text-[#0F4C81] font-semibold hover:text-[#FDB813] hover:underline group text-lg"
              >
                Learn More 
                <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition" />
              </a>
            </div>
            <div className="order-1 lg:order-2 overflow-hidden rounded-xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&q=80&w=1000"
                className="h-[500px] w-full object-cover transform hover:scale-105 transition duration-500"
                alt="Cafeteria"
              />
            </div>
          </div>
        </section>

        {/* Section 3: Library (Image | Text) */}
        <section className="max-w-7xl mx-auto py-8 px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="overflow-hidden rounded-xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=1000"
                className="h-[500px] w-full object-cover transform hover:scale-105 transition duration-500"
                alt="University Library"
              />
            </div>
            <div>
              <p className="uppercase tracking-widest text-[#FDB813] text-sm font-bold">
                Academic Support
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mt-4 tracking-tight">
                University Library
              </h2>
              <p className="mt-8 text-xl text-gray-600 leading-relaxed font-light">
                The University Library provides thousands of printed books, electronic journals, 
                research databases, collaborative learning spaces, digital repositories and quiet 
                study rooms for undergraduate and graduate students.
              </p>
              <a
                href="#"
                className="inline-flex items-center mt-10 text-[#0F4C81] font-semibold hover:text-[#FDB813] hover:underline group text-lg"
              >
                Learn More 
                <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition" />
              </a>
            </div>
          </div>
        </section>

        {/* Section 4: Health Center (Text | Image) */}
        <section className="max-w-7xl mx-auto py-8 px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <p className="uppercase tracking-widest text-[#FDB813] text-sm font-bold">
                Student Wellness
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mt-4 tracking-tight">
                Health Center
              </h2>
              <p className="mt-8 text-xl text-gray-600 leading-relaxed font-light">
                Providing essential medical care, preventive clinical guidance, and wellness consultation. 
                Dedicated health teams ensure student physical and mental health are supported year-round.
              </p>
              <a
                href="#"
                className="inline-flex items-center mt-10 text-[#0F4C81] font-semibold hover:text-[#FDB813] hover:underline group text-lg"
              >
                Learn More 
                <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition" />
              </a>
            </div>
            <div className="order-1 lg:order-2 overflow-hidden rounded-xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000"
                className="h-[500px] w-full object-cover transform hover:scale-105 transition duration-500"
                alt="Health Center"
              />
            </div>
          </div>
        </section>

        {/* Section 5: Innovation MakerSpace (Image | Text) */}
        <section className="max-w-7xl mx-auto py-8 px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="overflow-hidden rounded-xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1000"
                className="h-[500px] w-full object-cover transform hover:scale-105 transition duration-500"
                alt="MakerSpace"
              />
            </div>
            <div>
              <p className="uppercase tracking-widest text-[#FDB813] text-sm font-bold">
                Innovation & Prototyping
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mt-4 tracking-tight">
                Innovation MakerSpace
              </h2>
              <p className="mt-8 text-xl text-gray-600 leading-relaxed font-light">
                State-of-the-art laboratory outfitted for engineering rapid prototyping, 3D printing, 
                circuit development, and multi-disciplinary student design challenges.
              </p>
              <a
                href="#"
                className="inline-flex items-center mt-10 text-[#0F4C81] font-semibold hover:text-[#FDB813] hover:underline group text-lg"
              >
                Learn More 
                <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition" />
              </a>
            </div>
          </div>
        </section>

      </div>

      {/* 3. Campus Life Gallery Grid */}
      <section className="bg-[#fff] py-8 border-t border-[#0F4C81]/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <p className="uppercase tracking-widest text-[#FDB813] text-sm font-bold">
              Campus Life
            </p>
            <h2 className="text-4xl font-bold mt-2">Life at Gondar IoT</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 relative group overflow-hidden rounded-xl h-80 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                alt="Dormitories"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-end p-6">
                <span className="text-white font-semibold">Dormitories & Residential Life</span>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-xl h-80 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&q=80&w=800"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                alt="Cafeteria"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-end p-6">
                <span className="text-white font-semibold">Cafeteria Services</span>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-xl h-80 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                alt="Students in Library"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-end p-6">
                <span className="text-white font-semibold">Students in Library</span>
              </div>
            </div>

            <div className="md:col-span-2 relative group overflow-hidden rounded-xl h-80 shadow-md">
              <img src={stadiumImage}  alt="University of Gondar - Institute of Technology Campus"
               className="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy"/>
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-end p-6">
                <span className="text-white font-semibold">Football Stadium & Athletics</span>
              </div>
            </div>

            <div className="md:col-span-2 relative group overflow-hidden rounded-xl h-80 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1000"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                alt="MakerSpace Lab"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-end p-6">
                <span className="text-white font-semibold">Innovation MakerSpace</span>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-xl h-80 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                alt="Health Center"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-end p-6">
                <span className="text-white font-semibold">Student Health Center</span>
              </div>
            </div>
          </div>
        </div>
      </section>    

    </div>
  );
}