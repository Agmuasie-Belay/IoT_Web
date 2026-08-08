import React, { useState } from 'react';

const QA_PILLARS = [
  {
    id: 'evaluations',
    title: 'Teacher & Peer Evaluation',
    description: 'Structured classroom observations, peer reviews, and department head assessments to maintain high instructional standards.',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
    tags: ['Peer Review', 'Department Oversight', 'Class Monitoring'],
  },
  {
    id: 'curriculum',
    title: 'Industry-Aligned Curriculum',
    description: 'Periodic review and curriculum modernization driven by emerging industry job market demands and technological shifts.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    tags: ['Market Alignment', 'Skill Gaps', 'Curriculum Audit'],
  },
  {
    id: 'pedagogy',
    title: 'Continuous Pedagogical Training',
    description: 'Continuous short-term pedagogical workshops to enhance teaching methodologies, active learning, and EdTech tools.',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    tags: ['Short-Term Workshops', 'Active Learning', 'EdTech'],
  },
  {
    id: 'assessment',
    title: 'Continuous Student Assessment',
    description: 'Outcome-based assessment tracking to measure knowledge acquisition, practical engineering skills, and student evaluations.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    tags: ['Student Feedback', 'Practical Exams', 'Outcome Metrics'],
  },
];

const ASSESSMENT_FORMS = [
  { id: 1, title: 'Student Course & Instructor Evaluation Form', target: 'Students', format: 'Digital Portal' },
  { id: 2, title: 'Faculty Peer Review & Classroom Observation Form', target: 'Faculty', format: 'PDF / Form' },
  { id: 3, title: 'Department Head Evaluation Form', target: 'Department Heads', format: 'PDF / Form' },
  { id: 4, title: 'Curriculum & Industry Relevance Assessment Sheet', target: 'Industry Board & Faculty', format: 'PDF / Form' },
];

export default function QualityAssurancePage() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredForms = activeTab === 'all' 
    ? ASSESSMENT_FORMS 
    : ASSESSMENT_FORMS.filter(form => form.target.toLowerCase().includes(activeTab.toLowerCase()));

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      {/* Hero Header */}
      <section className="bg-[#006DAE] text-white py-16 px-6 md:px-12 border-b-4 border-b-yellow-400">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block px-3 py-1 bg-blue-600/20 text-white rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border border-blue-500/30">
            Institutional Governance
          </span>
          <h1 className="text-yellow-400 text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Quality Assurance Office
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-3xl leading-relaxed">
            Elevating the standard of engineering education through continuous monitoring, peer evaluations, industry-aligned curriculum updates, and targeted pedagogical excellence.
          </p>
        </div>
      </section>

      {/* Core Quality Framework */}
      <section className="py-12 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Quality Assurance Framework</h2>
          <p className="text-slate-600 text-sm md:text-base">
            Systematic processes designed to ensure continuous academic improvement and industry readiness.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {QA_PILLARS.map((pillar, index) => (
            <div 
              key={pillar.id} 
              className={`bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col ${
                index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'
              }`}
            >
              {/* Image Banner Container */}
              <div className="relative h-56 md:h-auto md:w-1/2 overflow-hidden bg-slate-100 shrink-0">
                <img 
                  src={pillar.image} 
                  alt={pillar.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent md:hidden" />
              </div>

              {/* Card Content */}
              <div className="p-6 md:p-8 md:w-1/2 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{pillar.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{pillar.description}</p>
                </div>

                {/* Activity Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                  {pillar.tags.map((tag, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-md font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Evaluation Forms & Resources */}
      <section className="py-12 px-6 md:px-12 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">Assessment & Evaluation Forms</h2>
              <p className="text-slate-600 text-sm">Access standardized feedback forms for academic monitoring.</p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {['all', 'students', 'faculty'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                    activeTab === tab
                      ? 'bg-blue-800 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredForms.map((form) => (
              <div key={form.id} className="p-5 border border-slate-200 rounded-lg flex items-center justify-between bg-slate-50 hover:bg-slate-100/80 transition-colors">
                <div>
                  <h4 className="font-semibold text-slate-800 text-lg mb-1">{form.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span>Target: <strong className="text-slate-700">{form.target}</strong></span>
                    <span>•</span>
                    <span>Format: {form.format}</span>
                  </div>
                </div>
                <button className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 hover:text-blue-800 hover:border-blue-800 hover:cursor-pointer rounded text-xg font-medium transition-colors shadow-sm">
                  Access Form
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Call to Action / Continuous Feedback */}
      <section className="py-12 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="bg-blue-800 text-white rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div>
            <h3 className="text-xl md:text-2xl font-bold mb-2 text-yellow-400">Have Feedback or Recommendations?</h3>
            <p className="text-blue-100 text-sm max-w-xl">
              We welcome constructive input from students, faculty, and industry partners to continuously refine our educational quality.
            </p>
          </div>
          <button className="whitespace-nowrap px-6 py-3 bg-white text-blue-600 hover:bg-blue-50 hover:cursor-pointer font-semibold rounded-lg text-sm transition-colors shadow">
            Submit Feedback
          </button>
        </div>
      </section>
    </div>
  );
}