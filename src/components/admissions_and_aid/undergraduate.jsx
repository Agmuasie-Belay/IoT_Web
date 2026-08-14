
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

  const regularPrograms = [
    "Electrical and Computer Engineering",
    "Civil Engineering",
    "Mechanical Engineering",
    "Industrial Engineering",
    "Architectural Engineering",
    "Hydraulics Engineering",
    "Chemical Engineering",
    "Biomedical Engineering",
    "Construction Management Engineering"
  ];

  const extensionPrograms = [
    "Electrical and Computer Engineering",
    "Civil Engineering",
    "Mechanical Engineering"
  ];

  const ugFaqs = [
    {
      q: 'How are regular undergraduate placements decided?',
      a: 'Placements are centrally assigned by the Ministry of Education (MoE) based on national EHEECE cut-off scores. The University Registrar, in consultation with academic units and the Academic Standards and Curriculum Review Committee (ASCRC), oversees final admission and department placement based on entrance results, student choice, and department intake capacity.'
    },
    {
      q: 'Are separate entrance exams required for engineering programs like Architecture?',
      a: 'Yes, special admissions for individual programs like Architecture and other specialized fields are determined by the concerned Institute/Department and may require a separate entrance examination administered by the department.'
    },
    {
      q: 'How are foreign high school results processed?',
      a: 'Foreign examination results must be officially certified and evaluated for equivalency to the EHEECE by the Ministry of Education (MoE).'
    },
    {
      q: 'Do TVET / Level 4 Diploma holders need a CoC certificate for Extension programs?',
      a: 'Yes, a Level 4 CoC certificate along with at least 2 years of relevant post-diploma work experience is mandatory for TVET graduates applying to extension programs.'
    }
  ];

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-16">
      {/* Hero Banner */}
      <HeroBanner 
        title="Undergraduate Admissions" 
        subtitle="Eligibility criteria, offered degree programs, and official admission requirements for prospective Institute of Technology (IoT) students."
      />

      <div className="max-w-6xl mx-auto px-4 space-y-10">
        
        {/* Admission Modalities Section */}
        <section className="space-y-6">
          <SectionTitle 
            title="Admission Pathways & Programs" 
            subtitle="Select an admission pathway to view offered engineering programs and entrance guidelines."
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
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-gray-900">
                      Regular Undergraduate Programs
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      Full-time campus-based engineering degree programs at IoT.
                    </p>
                  </div>
                  <span className="self-start sm:self-auto bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200 shrink-0">
                    MoE Central Placement (9 Programs)
                  </span>
                </div>

                {/* Placement Policy Overview */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <h4 className="font-serif font-bold text-slate-900 text-base border-b border-slate-200 pb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V5" />
                    </svg>
                    Placement & Institutional Directives
                  </h4>
                  <p className="text-gray-700 text-xs leading-relaxed">
                    University Placements to all regular undergraduate programs are processed through the Ministry of Education at the national level until such time that the University of Gondar establishes its own admission policies and procedures. 
                  </p>
                  <p className="text-gray-700 text-xs leading-relaxed">
                    The university conducts admission and enrollment to the different engineering programs based on student competency, results of the Ethiopian Higher Education Entrance Certificate Examination (EHEECE), student choice, separate entrance examination results (where applicable), and the intake capacity of Departments/Institutes. 
                  </p>
                  <div className="pt-2 flex flex-col md:flex-row gap-3 text-[11px] text-gray-600">
                    <span className="bg-white p-2.5 rounded border border-slate-200 flex items-center gap-1.5">
                      <strong>Governance:</strong> Processed by University Registrar with ASCRC (Academic Standards and Curriculum Review Committee).
                    </span>
                    <span className="bg-white p-2.5 rounded border border-slate-200 flex items-center gap-1.5">
                      <strong>Foreign Credentials:</strong> Must be certified by MoE for equivalency to the EHEECE.
                    </span>
                  </div>
                </div>

                {/* Minimum Admission Requirements */}
                <div className="space-y-4">
                  <h4 className="font-serif font-bold text-gray-900 text-lg border-b border-gray-100 pb-2">
                    Minimum Regular Admission Requirements
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-gray-700">
                    <div className="flex items-start gap-2.5 bg-amber-50/60 p-3.5 rounded-lg border border-amber-200/60">
                      <span className="text-amber-800 font-bold shrink-0">✓</span>
                      <span>Meet the EHEEE score cut-off point set by the Ministry of Education for eligibility to join tertiary education for the specified academic year.</span>
                    </div>
                    <div className="flex items-start gap-2.5 bg-amber-50/60 p-3.5 rounded-lg border border-amber-200/60">
                      <span className="text-amber-800 font-bold shrink-0">✓</span>
                      <span>Produce original and copy of the EHEEE (12th grade) score card.</span>
                    </div>
                    <div className="flex items-start gap-2.5 bg-amber-50/60 p-3.5 rounded-lg border border-amber-200/60">
                      <span className="text-amber-800 font-bold shrink-0">✓</span>
                      <span>Produce original and copy of ESLCE (10th grade) score card.</span>
                    </div>
                    <div className="flex items-start gap-2.5 bg-amber-50/60 p-3.5 rounded-lg border border-amber-200/60">
                      <span className="text-amber-800 font-bold shrink-0">✓</span>
                      <span>Produce official academic transcript for preparatory high school.</span>
                    </div>
                    <div className="flex items-start gap-2.5 bg-amber-50/60 p-3.5 rounded-lg border border-amber-200/60">
                      <span className="text-amber-800 font-bold shrink-0">✓</span>
                      <span>Properly complete the Admission Application Form / Register online via the official portal.</span>
                    </div>
                    <div className="flex items-start gap-2.5 bg-amber-50/60 p-3.5 rounded-lg border border-amber-200/60">
                      <span className="text-amber-800 font-bold shrink-0">✓</span>
                      <span>For private applicants: Present proof of required fee payment receipts.</span>
                    </div>
                  </div>
                </div>

                {/* Special Admissions & Department Entrance Notice */}
                <div className="bg-amber-800 text-white p-4 rounded-xl text-xs space-y-1.5 shadow-sm">
                  <h5 className="font-bold text-amber-300 uppercase tracking-wider text-[11px]">
                    Special Admissions Criteria (e.g., Architecture)
                  </h5>
                  <p className="leading-relaxed">
                    Criteria for special admissions to individual specialized programs such as <strong>Architectural Engineering</strong> are determined by the Institute of Technology and respective departments. These may require a separate entrance examination administered directly by the department.
                  </p>
                </div>

                {/* Offered Regular Programs List */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-3">
                  <h4 className="font-serif font-bold text-amber-900 text-base border-b border-gray-200 pb-2">
                    Offered Regular Programs (9 Fields of Study)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                    {regularPrograms.map((prog, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 bg-white p-3 rounded-lg border border-gray-200 shadow-2xs">
                        <span className="w-2 h-2 rounded-full bg-amber-800 shrink-0"></span>
                        <span className="text-xs font-medium text-gray-800">{prog}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. EXTENSION PROGRAM */}
            {activeTab === 'extension' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-gray-900">
                      Extension Program (Evening / Weekend)
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      Flexible evening or weekend study options for working professionals and self-sponsored applicants.
                    </p>
                  </div>
                  <span className="self-start sm:self-auto bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-200 shrink-0">
                    Self-Sponsored (3 Programs)
                  </span>
                </div>

                {/* Offered Extension Programs List */}
                <div className="bg-amber-50/50 border border-amber-200/80 rounded-xl p-5 space-y-3">
                  <h4 className="font-serif font-bold text-amber-900 text-base border-b border-amber-200 pb-2">
                    Offered Extension Programs (3 Fields of Study)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                    {extensionPrograms.map((prog, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 bg-white p-3 rounded-lg border border-amber-100 shadow-2xs">
                        <span className="w-2 h-2 rounded-full bg-amber-800 shrink-0"></span>
                        <span className="text-xs font-semibold text-gray-800">{prog}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Requirements Cards */}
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