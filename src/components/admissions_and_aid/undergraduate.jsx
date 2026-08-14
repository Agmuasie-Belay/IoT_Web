
import React, { useState } from 'react';
import HeroBanner from '../ui/layout/HeroBanner.jsx';
import SectionTitle from '../ui/layout/SectionTitle.jsx';
import FaqAccordion from '../ui/FaqAccordion.jsx';

export default function UndergraduateAdmission() {
  const [activeTab, setActiveTab] = useState('regular');

  const pathways = [
    { id: 'regular', name: 'Regular Program' },
    { id: 'extension', name: 'Extension (Evening / Weekend)' },
  ];

  const ugFaqs = [
    {
      q: 'How are regular undergraduate placements decided?',
      a: 'Regular placements at the Institute of Technology (IoT) are centrally assigned by the Ministry of Education (MoE) based on national EHEEE examination cut-off scores.'
    },
    {
      q: 'Do TVET / Level 4 Diploma holders need a CoC certificate for Extension programs?',
      a: 'Yes, a Level 4 CoC certificate along with at least 2 years of relevant post-diploma work experience is mandatory for TVET graduates.'
    },
    {
      q: 'Where do I submit my application for Extension programs?',
      a: 'All applications, transcripts, and registration details must be submitted online through the official University of Gondar Registrar portal.'
    }
  ];

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-16">
      {/* Hero Banner with breadcrumbs commented out as requested */}
      <HeroBanner 
        title="Undergraduate Admissions" 
        subtitle="Eligibility criteria, admission pathways, and requirements for prospective Institute of Technology (IoT) students."
      />

      <div className="max-w-6xl mx-auto px-4 space-y-10">
        
        {/* Admission Modalities Section */}
        <section className="space-y-6">
          <SectionTitle 
            title="Admission Pathways & Requirements" 
            subtitle="Select an active study pathway below to view detailed entry guidelines for IoT."
          />

          {/* Navigation Tabs */}
          <div className="flex border-b border-gray-200 bg-white rounded-t-xl p-2 gap-2 shadow-sm">
            {pathways.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-amber-800 text-white shadow-sm'
                    : 'text-gray-600 hover:text-amber-800 hover:bg-amber-50/50'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${activeTab === tab.id ? 'bg-amber-300' : 'bg-gray-300'}`}></span>
                {tab.name}
              </button>
            ))}
          </div>

          {/* Tab Content Box */}
          <div className="bg-white p-6 md:p-8 rounded-b-xl border border-gray-200 shadow-sm transition-all duration-300">
            
            {/* 1. REGULAR PROGRAM */}
            {activeTab === 'regular' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-gray-900">
                      Regular Undergraduate Program
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      Full-time campus-based engineering degree programs.
                    </p>
                  </div>
                  <span className="hidden sm:inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                    MoE Central Placement
                  </span>
                </div>

                <p className="text-gray-700 text-sm leading-relaxed">
                  Placements into regular undergraduate engineering programs at the Institute of Technology (IoT) are managed directly and centrally by the Ministry of Education (MoE) based on national higher education entrance result cut-off points.
                </p>

                <div className="bg-amber-50/80 border-l-4 border-amber-800 p-5 rounded-r-lg space-y-3">
                  <h4 className="font-bold text-amber-900 text-sm flex items-center gap-2">
                    <svg className="w-4 h-4 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Key Program Directives & Rules
                  </h4>
                  <ul className="space-y-2 text-xs text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-800 font-bold">•</span>
                      <span>Must meet the national Ethiopian Secondary Education Completion Examination (EHEEE) cut-off points established for the given academic year.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-800 font-bold">•</span>
                      <span>Department assignments (e.g., Computer, Electrical, Civil, Mechanical) are finalized following the completion of core common natural science courses.</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {/* 2. EXTENSION PROGRAM */}
            {activeTab === 'extension' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-gray-900">
                      Extension Program (Evening / Weekend)
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      Flexible evening or weekend programs tailored for working professionals and self-sponsored applicants.
                    </p>
                  </div>
                  <span className="hidden sm:inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-200">
                    Self-Sponsored
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  
                  {/* Preparatory Card */}
                  <div className="border border-gray-200 rounded-xl p-6 bg-gradient-to-b from-white to-gray-50/50 shadow-sm hover:shadow-md transition-shadow space-y-4">
                    <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                      <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 text-xs font-bold flex items-center justify-center">1</span>
                      <h4 className="font-serif font-bold text-amber-900 text-base">
                        Preparatory High School Applicants
                      </h4>
                    </div>
                    <ul className="space-y-2.5 text-xs text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-amber-800 font-bold">✓</span>
                        <span>Must meet the EHEEE score cut-off point set by the Ministry of Education for non-regular admissions.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-800 font-bold">✓</span>
                        <span>Original & copy of Grade 12 (EHEEE) score card.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-800 font-bold">✓</span>
                        <span>Original & copy of Grade 10 (ESLCE) score card.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-800 font-bold">✓</span>
                        <span>Official high school transcript covering Grades 9–12.</span>
                      </li>
                    </ul>
                  </div>

                  {/* TVET / Diploma Card */}
                  <div className="border border-gray-200 rounded-xl p-6 bg-gradient-to-b from-white to-gray-50/50 shadow-sm hover:shadow-md transition-shadow space-y-4">
                    <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                      <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 text-xs font-bold flex items-center justify-center">2</span>
                      <h4 className="font-serif font-bold text-amber-900 text-base">
                        TVET / Level 4 Diploma Holders
                      </h4>
                    </div>
                    <ul className="space-y-2.5 text-xs text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-amber-800 font-bold">✓</span>
                        <span>Original & copy of Level 4 Diploma (10+4) and Level 4 CoC certificate.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-800 font-bold">✓</span>
                        <span>Official academic transcript and Grade 12 score card.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-800 font-bold">✓</span>
                        <span>Proof of at least 2 years of relevant work experience after obtaining the diploma.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-800 font-bold">✓</span>
                        <span>Pass the university entrance examination where applicable.</span>
                      </li>
                    </ul>
                  </div>

                </div>
              </div>
            )}

          </div>
        </section>

        {/* Embedded FAQ Accordion */}
        <FaqAccordion 
          title="Undergraduate Admission FAQs" 
          items={ugFaqs} 
        />

        {/* Official Portal Link Callout */}
        <section className="bg-gray-900 text-white p-6 md:p-8 rounded-xl shadow-md flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Application Portal</span>
            <h3 className="font-serif text-xl font-bold">Ready to Apply for Undergraduate Studies?</h3>
            <p className="text-xs text-gray-300">Submit your application documents and verify admission dates on the official University Registrar portal.</p>
          </div>
          <a
            href="https://registrar.uog.edu.et/undergraduate-admission/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white font-medium text-xs rounded-lg transition-colors shrink-0 shadow-sm flex items-center gap-2"
          >
            Visit Registrar Portal →
          </a>
        </section>

      </div>
    </div>
  );
}