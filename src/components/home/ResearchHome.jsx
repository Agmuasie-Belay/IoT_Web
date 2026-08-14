import React, { useState } from 'react';
import EVTechnologyImage from "../../assets/img/EV Technologies.jpg";

const researchThemes = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    title: 'Artificial Intelligence & Robotics',
    description: 'Focusing on deep learning models, natural language processing, and autonomous robotic systems.',
    activities: ['Computer Vision', 'NLP Pipelines', 'Autonomous Drones']
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80',
    title: 'Renewable Energy & Smart Grids',
    description: 'Innovating solar cell efficiency, battery storage solutions, and localized power grids.',
    activities: ['Grid Integration', 'Solar Analytics', 'Thermal Storage']
  },
  {
    id: 3,  
    image: EVTechnologyImage,
    title: 'Electric Vehicle Infrastructure',
    description: 'Researching high-speed charging networks, EV powertrain efficiency, and battery life cycle.',
    activities: ['Battery Health AI', 'Grid Load Balancing']
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    title: 'Cybersecurity & IoT Systems',
    description: 'Developing secure end-to-end communication protocols for smart industrial sensors.',
    activities: ['Zero-Trust Architecture', 'Edge Computing Security']
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    title: 'Sustainable Infrastructure & Water Resources',
    description: 'Designing resilient urban structures, sustainable architectural models, and smart water management systems.',
    activities: ['Structural Modeling', 'Hydraulic Simulation', 'Sustainable Architecture']
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    title: 'Advanced Materials & Thermal Systems',
    description: 'Advancing thermal energy conversion, advanced material synthesis, process optimization, and fluid dynamics.',
    activities: ['Process Engineering', 'Thermal Systems', 'Advanced Materials']
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    title: 'Medical Devices & Health Technologies',
    description: 'Developing low-cost diagnostic devices, medical imaging technologies, bio-sensors, and healthcare instrument innovations.',
    activities: ['Medical Instrumentation', 'Biosignals & Imaging', 'Healthcare Devices']
  }
];

export default function ResearchHome() {
  const [selectedTheme, setSelectedTheme] = useState(1);

  return (
    <div className="w-full min-h-screen bg-slate-100 p-6 md:p-12">
      {/* 2-Column Main Layout */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 items-start">
        
        {/* Left Side: Fixed/Pinned Section Title */}
        <div className="w-full md:w-1/3 md:sticky md:top-8">
          <span className="text-sm font-bold tracking-wider text-blue-600 uppercase mb-2 block">
            Our Research Focuses On
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight mb-4">
            National Research & Development
          </h1>
          <p className="text-gray-600 text-base leading-relaxed">
            Exploring multi-disciplinary research initiatives aimed at solving strategic technological challenges.
          </p>
        </div>

        {/* Right Side: Alternating Layout Cards */}
        <div className="w-full md:w-2/3 flex flex-col gap-6 bg-white">
          {researchThemes.map((theme, index) => {
            const isSelected = selectedTheme === theme.id;
            const isEven = index % 2 === 0; // Toggle alternating orientation

            return (
              <div className={`overflow-hidden transition-all duration-200 cursor-pointer p-4 border-b-2 border-b-slate-100 flex flex-col ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Image Side */}
                <div className="w-full md:w-2/5 h-48 md:h-auto shrink-0 overflow-hidden bg-gray-100 relative">
                  <img 
                    src={theme.image} 
                    alt={theme.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                {/* Content Side */}
                <div className="p-6 flex flex-col flex-grow justify-between w-full md:w-3/5">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {theme.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">
                      {theme.description}
                    </p>
                  </div>

                  {/* Sub-Theme / Activity Tags */}
                  <div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Research Tracks
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {theme.activities.map((act, actIdx) => (
                        <span 
                          key={actIdx} 
                          className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium"
                        >
                          {act}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}