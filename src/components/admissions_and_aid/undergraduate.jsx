
import React, { useState } from 'react';
import HeroBanner from '../ui/layout/HeroBanner.jsx';
import SectionTitle from '../ui/layout/SectionTitle.jsx';
import FaqAccordion from '../ui/FaqAccordion.jsx';

export default function UndergraduateAdmission() {
  const [activeTab, setActiveTab] = useState('regular');

  const pathways = [
    { id: 'regular', name: 'Regular Program' },
    { id: 'extension', name: 'Extension (Evening)' },
    { id: 'inservice', name: 'In-Service (Kiremt/Summer)' },
    { id: 'advanced', name: 'Advanced Standing' },
  ];

  const ugFaqs = [
    {
      q: 'How are regular undergraduate placements decided?',
      a: 'Regular placements are centrally assigned by the Ministry of Education (MoE) based on national EHEEE examination cut-off scores.'
    },
    {
      q: 'Do TVET/Diploma holders need a CoC certificate for Extension programs?',
      a: 'Yes, Level 4 CoC certificate and at least 2 years of relevant post-diploma work experience are required. Exceptions apply to agriculture diploma holders or MoE-employed teachers upgrading in their major field.'
    },
    {
      q: 'What is the residency credit requirement for Advanced Standing admission?',
      a: 'Advanced standing candidates must take at least two-thirds (2/3) of the program\'s total credits as a regular student at UoG to be awarded a degree.'
    },
    {
      q: 'What grade is required for course exemption in Advanced Standing?',
      a: 'Exemptions for common courses require a minimum grade of "B" or better in equivalent credit courses from recognized institutions.'
    }
  ];

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-12">
      <HeroBanner 
        title="Undergraduate Admissions" 
        subtitle="Detailed criteria, eligibility, and document requirements for prospective IoT engineering students."
        // breadcrumb={["Home", "Admission & Aid", "Undergraduate"]}
      />

      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <section className="space-y-6">
          <SectionTitle 
            title="Admission Modalities & Detailed Criteria" 
            subtitle="Select an admission pathway to review complete official guidelines."
          />

          <div className="flex flex-wrap border-b border-gray-200 bg-white rounded-t-lg p-2 gap-2 shadow-sm">
            {pathways.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 text-sm font-semibold rounded-md transition-all ${
                  activeTab === tab.id
                    ? 'bg-amber-800 text-white shadow-sm'
                    : 'text-gray-600 hover:text-amber-800 hover:bg-gray-100'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          <div className="bg-white p-6 md:p-8 rounded-b-lg border border-gray-200 shadow-sm space-y-6">
            {/* REGULAR PROGRAM */}
            {activeTab === 'regular' && (
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-gray-900 border-b border-gray-100 pb-2">
                  Regular Undergraduate Program
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Placements into regular undergraduate engineering programs at the Institute of Technology (IoT) are centrally assigned by the Ministry of Education (MoE) based on national higher education entrance result cut-off points.
                </p>
                <div className="bg-amber-50 border-l-4 border-amber-800 p-4 rounded-r-md text-xs text-gray-700 space-y-1.5">
                  <p className="font-bold text-gray-900 text-sm">General Directives:</p>
                  <p>• Must meet national entrance exam cut-off points established by MoE for the given academic year.</p>
                  <p>• Department assignments (Computer, Electrical, Civil, Mechanical, etc.) are processed following completion of common natural science courses.</p>
                </div>
              </div>
            )}

            {/* EXTENSION PROGRAM */}
            {activeTab === 'extension' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-gray-900 border-b border-gray-100 pb-2">
                    Extension (Evening / Weekend) Program
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed mt-2">
                    Open to self-sponsored candidates, preparatory graduates, and working professionals seeking evening or weekend engineering studies.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-gray-200 p-5 rounded-lg bg-gray-50/50 space-y-3">
                    <h4 className="font-serif font-bold text-amber-900 text-base border-b border-gray-200 pb-2">
                      1. Preparatory High School Applicants
                    </h4>
                    <ul className="space-y-2 text-xs text-gray-700">
                      <li className="flex items-start gap-2"><span className="text-amber-800 font-bold">•</span><span>Must meet the EHEEE score cut-off point set by the Ministry of Education.</span></li>
                      <li className="flex items-start gap-2"><span className="text-amber-800 font-bold">•</span><span>Original & copy of EHEEE (12th grade) score card.</span></li>
                      <li className="flex items-start gap-2"><span className="text-amber-800 font-bold">•</span><span>Original & copy of ESLCE (10th grade) score card.</span></li>
                      <li className="flex items-start gap-2"><span className="text-amber-800 font-bold">•</span><span>Official preparatory high school transcript.</span></li>
                      <li className="flex items-start gap-2"><span className="text-amber-800 font-bold">•</span><span>Complete online registration & present proof of required fee payment.</span></li>
                    </ul>
                  </div>

                  <div className="border border-gray-200 p-5 rounded-lg bg-gray-50/50 space-y-3">
                    <h4 className="font-serif font-bold text-amber-900 text-base border-b border-gray-200 pb-2">
                      2. TVET / Diploma Holders
                    </h4>
                    <ul className="space-y-2 text-xs text-gray-700">
                      <li className="flex items-start gap-2"><span className="text-amber-800 font-bold">•</span><span>Original & copy of Level 4 Diploma (10+4) and Level 4 CoC certificate.</span></li>
                      <li className="flex items-start gap-2"><span className="text-amber-800 font-bold">•</span><span>Official academic transcript and original/copy EHEEE score card.</span></li>
                      <li className="flex items-start gap-2"><span className="text-amber-800 font-bold">•</span><span>Documentation proving at least 2 years of work experience after obtaining diploma.</span></li>
                      <li className="flex items-start gap-2"><span className="text-amber-800 font-bold">•</span><span>Pass university entrance exam and complete online portal registration.</span></li>
                    </ul>
                    <p className="text-[11px] text-amber-900 bg-amber-50 p-2 rounded border border-amber-200 italic">
                      <strong>Exemptions:</strong> CoC requirement is waived for MoE-employed teachers upgrading in their original major or agriculture diploma holders.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* IN-SERVICE PROGRAM */}
            {activeTab === 'inservice' && (
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-gray-900 border-b border-gray-100 pb-2">
                  In-Service (Kiremt / Summer) Program
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Admission requirements for Kiremt applicants (private or government sponsored) are <strong>identical to the Extension Undergraduate Program criteria</strong>.
                </p>
              </div>
            )}

            {/* ADVANCED STANDING */}
            {activeTab === 'advanced' && (
              <div className="space-y-6">
                <h3 className="font-serif text-2xl font-bold text-gray-900 border-b border-gray-100 pb-2">
                  Advanced Level (Advanced Standing) Admission
                </h3>
                <div className="space-y-3 text-xs text-gray-700">
                  <p>• Requires minimum 1 academic year completed at recognized institution OR Diploma + Level 4 CoC with CGPA ≥ 3.0.</p>
                  <p>• Exemptions granted for common courses with grade 'B' or better.</p>
                  <p className="text-amber-900 font-semibold bg-amber-50 p-3 rounded border border-amber-200">
                    Must complete at least two-thirds (2/3) of total program course credits as a regular student at UoG.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Embedded Contextual FAQ Accordion */}
        <FaqAccordion 
          title="Undergraduate Admission FAQs" 
          items={ugFaqs} 
        />

        {/* Official Portal Link Section */}
        <section className="bg-gray-900 text-white p-6 rounded-lg shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-amber-400">Official Registrar Portal</h3>
            <p className="text-xs text-gray-300">Submit application forms and payment receipts online via the UoG portal.</p>
          </div>
          <a
            href="https://registrar.uog.edu.et/undergraduate-admission/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-amber-800 hover:bg-amber-900 text-white font-medium text-xs rounded transition-colors shrink-0"
          >
            Go to UoG Registrar Page →
          </a>
        </section>
      </div>
    </div>
  );
}