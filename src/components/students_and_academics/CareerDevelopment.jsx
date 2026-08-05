import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const pathwaysData = [
  {
    id: 'academia',
    title: 'Academia',
    summary: 'Higher education teaching, academic research, grant management, and institution governance.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Academic lecture hall and research setting',
    roles: [
      'Lecturer', 'Researcher', 'Research Fellow', 'Research Officer',
      'Research Associate', 'Educator', 'Learning Advisor',
      'Data Manager', 'Research Grant Officer'
    ],
    competencies: [
      'Critical Thinking', 'Communication', 'Leadership', 'Creativity',
      'Ethical Practice', 'Digital & Technological Literacy', 'Project Management'
    ],
    skillAreas: [
      'Impact & Translation', 'Data Collection & Analysis', 'Abstract Thinking & Design',
      'Research Data Management', 'Synthesis', 'Responsible Research',
      'Mentoring & Teaching', 'Educational Technology', 'Integrity & Accountability',
      'Planning & Time Management', 'Design & Methodology', 'Budget & Grants'
    ]
  },
  {
    id: 'industry',
    title: 'Industry',
    summary: 'Commercial R&D, data analytics, product coordination, software development, and consultancy.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Modern industrial technology office',
    roles: [
      'Scientist', 'Researcher', 'Research Scientist', 'Data Scientist',
      'Research Manager', 'Program Manager', 'Product Manager/Coordinator',
      'Publishing Manager', 'Consultant', 'Specialist', 'Advisor',
      'Officer', 'UX Designer', 'Instructional Designer', 'Writer', 'Editor', 'Trainer'
    ],
    competencies: [
      'Entrepreneurship', 'Digital & Technological Literacy',
      'Critical Thinking', 'Project Management', 'Creativity'
    ],
    skillAreas: [
      'Impact, Innovation & Problem-led Thinking', 'Business & Commercial Mindset',
      'Data Collection & Analysis', 'Data Fluency', 'Statistics & Analytics',
      'Scripting & Coding', 'Generative AI', 'Localized Global Perspectives',
      'Planning & Time Management', 'Budget & Grants', 'Risk Management', 'Abstract Thinking & Design'
    ]
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    summary: 'Venture creation, business strategy, product development, market validation, and startup management.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Entrepreneurial startup planning session',
    roles: [
      'Entrepreneur', 'Marketing Executive', 'Financial Analyst',
      'Business Consultant', 'Business Development Manager', 'Graphic Designer',
      'Freelance Writer', 'Public Relations Specialist', 'Social Media Specialist',
      'User-Experience Designer', 'Information Systems Manager'
    ],
    competencies: [
      'Entrepreneurship', 'Critical Thinking', 'Creativity', 'Project Management'
    ],
    skillAreas: [
      'Customer Identification & Validation', 'Market & Competitor Analysis',
      'Localized Global Perspectives', 'Intellectual Property Strategy',
      'Impact, Innovation & Problem-led Thinking', 'Business Mindset',
      'Imaginative Processes', 'Abstract Thinking & Design',
      'Planning & Time Management', 'Budget & Grants', 'Risk Management'
    ]
  },
  {
    id: 'government',
    title: 'Government & Community',
    summary: 'Public policy execution, social impact, non-profit leadership, research governance, and advocacy.',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Public policy and community engagement meeting',
    roles: [
      'Researcher', 'Research Scientist', 'Policy Analyst', 'Project Officer',
      'Research Officer', 'Research Governance Officer', 'Research Monitoring Officer',
      'Program Officer', 'Communication & Engagement Officer',
      'Grant Administrator', 'Fundraising Coordinator', 'Instructional Designer'
    ],
    competencies: [
      'Project Management', 'Leadership', 'Collaboration',
      'Digital & Technological Literacy', 'Entrepreneurship', 'Creativity', 'Critical Thinking'
    ],
    skillAreas: [
      'Policy Development & Government Relations', 'Inclusive Leadership',
      'Social & Cultural Awareness', 'Ethical Data Use',
      'Statistics & Analytics', 'Planning & Time Management', 'Budget & Grants',
      'Impact & Innovation', 'Risk Management', 'Localized Global Perspectives'
    ]
  }
];

export default function MonashChevronCardsPathways() {
  const [openSections, setOpenSections] = useState({
    academia: true,
    industry: false,
    entrepreneurship: false,
    government: false
  });

  const toggleSection = (id) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const expandAll = () => {
    setOpenSections({
      academia: true,
      industry: true,
      entrepreneurship: true,
      government: true
    });
  };

  const collapseAll = () => {
    setOpenSections({
      academia: false,
      industry: false,
      entrepreneurship: false,
      government: false
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-16">
      {/* Hero Header */}
      <header className="bg-[#006DAE] text-white px-6 py-12 border-b-4 border-yellow-400">
        <div className="max-w-5xl mx-auto">
         <h1 className="text-3xl md:text-4xl font-bold mb-3 text-yellow-400">
            Career Pathways
          </h1>
          <p className="text-base leading-relaxed max-w-3xl text-white">
            Find professional development activities to elevate your career pathways. Select a section to expand key capabilities, skills, and opportunities.
          </p>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Global Controls */}
        <div className="flex justify-end items-center gap-2 mb-4">
          <button 
            onClick={expandAll}
            className="text-sm font-semibold text-[#006DAE] hover:underline px-2 py-1 rounded transition-colors"
          >
            Expand All
          </button>
          <span className="text-gray-300">|</span>
          <button 
            onClick={collapseAll}
            className="text-sm font-semibold text-[#006DAE] hover:underline px-2 py-1 rounded transition-colors"
          >
            Collapse All
          </button>
        </div>

        {/* Collapsible Accordion Grid */}
        <div className="flex flex-col gap-4">
          {pathwaysData.map((item) => {
            const isOpen = !!openSections[item.id];
            return (
              <div 
                key={item.id} 
                className="bg-white rounded-lg border border-gray-300 shadow-sm overflow-hidden"
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleSection(item.id)}
                  className={`w-full p-5 md:px-6 md:py-5 bg-white text-left flex justify-between items-center transition-colors hover:bg-gray-50/80 ${
                    isOpen ? 'border-b border-gray-200' : ''
                  }`}
                  aria-expanded={isOpen}
                >
                  <div className="pr-4">
                    <h2 className="text-xl font-bold text-[#006DAE] mb-1">
                      {item.title}
                    </h2>
                    <p className="text-sm text-gray-600 leading-snug">
                      {item.summary}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                      {item.skillAreas.length} Skills
                    </span>
                    <span className="text-[#006DAE] w-5 text-center flex items-center justify-center">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </div>
                </button>

                {/* Expanded Content Section */}
                {isOpen && (
                  <div className="p-6 bg-gray-50/50 space-y-5">
                    
                    {/* Hero Feature Card */}
                    <div className="flex flex-col sm:flex-row bg-white rounded-lg border border-gray-200 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.imageAlt} 
                        className="w-full sm:w-72 h-48 object-cover flex-shrink-0" 
                      />
                      <div className="p-5 flex-1 min-w-[260px]">
                        <h3 className="text-lg font-bold text-[#006DAE] mb-2">
                          Pathway Focus: {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">
                          {item.summary}
                        </p>
                        
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-3">
                            Core Graduate Competencies
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {item.competencies.map((comp, idx) => (
                              <span 
                                key={idx} 
                                className="bg-sky-50 text-[#006DAE] border border-sky-200 text-xs font-semibold px-2.5 py-1 rounded"
                              >
                                {comp}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content Sub-Grid Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      
                      {/* Opportunities Card */}
                      <div className="bg-white p-5 rounded-lg border border-gray-200">
                        <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-3">
                          Career Opportunities
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {item.roles.map((role, idx) => (
                            <span 
                              key={idx} 
                              className="bg-gray-100 text-gray-700 text-xs font-medium px-2.5 py-1 rounded"
                            >
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Skill Focus Areas Card */}
                      <div className="bg-white p-5 rounded-lg border border-gray-200">
                        <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-3">
                          Skill Development Areas
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {item.skillAreas.map((skill, idx) => (
                            <div key={idx} className="text-xs text-gray-700 leading-tight flex items-start gap-1.5">
                              <span className="text-[#006DAE] font-bold select-none">•</span> 
                              <span>{skill}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}