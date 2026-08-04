// import React, { useState } from "react";
// //import HeroBanner from "../layout/HeroBanner";
// import HeroBanner from "../ui/layout/HeroBanner";
// import SectionTitle from "../ui/layout/SectionTitle";
// import QuickContactCard from "../ui/cards/QuickContactCard";
// import { BookOpen, CheckCircle, FileText, Send } from "lucide-react";

// export default function Undergraduate() {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     program: "Software Engineering",
//     gpa: "",
//     documents: null,
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Undergraduate application submitted successfully!");
//   };

//   const contactData = {
//     title: "Undergraduate Admissions Office",
//     description: "Questions about entry requirements or the application process? Reach out to our dedicated support team.",
//     email: "undergrad.admissions@uog.edu.et",
//     phone: "+251 581 14 1234",
//     icon: "graduation-cap",
//     color: "blue"
//   };

//   return (
//     <div className="space-y-12">
//       <HeroBanner 
//         title="Undergraduate Admissions" 
//         subtitle="Start your engineering journey with our top-tier Bachelor of Science programs."
//         breadcrumb={["Home", "Admission & Aid", "Undergraduate"]}
//       />

//       <div className="max-w-4xl mx-auto space-y-10 px-4">
//         {/* Overview Section */}
//         <section>
//           <SectionTitle 
//             title="Admission Requirements" 
//             subtitle="Criteria for regular and transfer students entering our BSc programs."
//           />
//           <ul className="space-y-3 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
//             <li className="flex items-start gap-3 text-gray-700">
//               <CheckCircle className="text-green-600 mt-1 shrink-0" size={20} />
//               <span>Completion of Ethiopian University Entrance Examination (EUEE) with passing cut-off marks.</span>
//             </li>
//             <li className="flex items-start gap-3 text-gray-700">
//               <CheckCircle className="text-green-600 mt-1 shrink-0" size={20} />
//               <span>Official High School Transcript (Grades 9–12).</span>
//             </li>
//             <li className="flex items-start gap-3 text-gray-700">
//               <CheckCircle className="text-green-600 mt-1 shrink-0" size={20} />
//               <span>Strong background in Mathematics, Physics, and English proficiency.</span>
//             </li>
//           </ul>
//         </section>

//         {/* Application Form */}
//         <section className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
//           <div className="flex items-center gap-3 mb-6">
//             <FileText className="text-[#0F4C81]" size={28} />
//             <h2 className="text-2xl font-bold text-[#0F4C81]">Online Application Portal</h2>
//           </div>
          
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
//                 <input 
//                   type="text" 
//                   required
//                   className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none"
//                   onChange={(e) => setFormData({...formData, fullName: e.target.value})}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
//                 <input 
//                   type="email" 
//                   required
//                   className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none"
//                   onChange={(e) => setFormData({...formData, email: e.target.value})}
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
//                 <input 
//                   type="tel" 
//                   required
//                   className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none"
//                   onChange={(e) => setFormData({...formData, phone: e.target.value})}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Intended Program</label>
//                 <select 
//                   className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none bg-white"
//                   onChange={(e) => setFormData({...formData, program: e.target.value})}
//                 >
//                   <option>Computer Engineering</option>
//                   <option>Electrical Engineering</option>
//                   <option>Software Engineering</option>
//                   <option>Mechanical Engineering</option>
//                   <option>Civil Engineering</option>
//                 </select>
//               </div>
//             </div>

//             <button 
//               type="submit" 
//               className="inline-flex items-center gap-2 bg-[#0F4C81] hover:bg-blue-900 text-white px-6 py-3 rounded-lg font-medium transition-colors cursor-pointer"
//             >
//               <Send size={18} />
//               Submit Undergraduate Application
//             </button>
//           </form>
//         </section>

//         {/* Contact Info */}
//         <QuickContactCard card={contactData} />
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import HeroBanner from "../ui/layout/HeroBanner";
import SectionTitle from "../ui/layout/SectionTitle";
import QuickContactCard from "../ui/cards/QuickContactCard";
import { CheckCircle, FileText, Send, Calendar, HelpCircle, ChevronDown, ChevronUp, AlertCircle } from "lucide-react";

export default function Undergraduate() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    program: "Software Engineering",
  });

  // State for FAQ Accordion Toggle
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Undergraduate application submitted successfully!");
  };

  // Important Dates Data
  const importantDates = [
    { title: "Application Opens", date: "September 01, 2026", status: "Upcoming", badge: "bg-blue-100 text-blue-800" },
    { title: "Early Bird Deadline", date: "October 15, 2026", status: "Priority", badge: "bg-amber-100 text-amber-800" },
    { title: "Final Closing Date", date: "November 30, 2026", status: "Strict", badge: "bg-red-100 text-red-800" },
    { title: "Class Commencement", date: "January 10, 2027", status: "Info", badge: "bg-green-100 text-green-800" }
  ];

  // Frequently Asked Questions
  const faqs = [
    {
      q: "What are the tuition fees for undergraduate self-sponsored programs?",
      a: "Tuition fees are calculated per credit hour. Regular government-assigned students follow standard cost-sharing agreements, while self-sponsored students pay a designated rate per credit hour prior to registration."
    },
    {
      q: "When is the deadline for applying for undergraduate admission?",
      a: "The final closing date for the upcoming academic intake is November 30, 2026. Early submissions before October 15 receive priority processing."
    },
    {
      q: "Can I pay my tuition fees in installments?",
      a: "Yes, tuition fees can be paid in two installments per semester. The first 50% is required during registration, and the remaining 50% before the mid-semester examination."
    },
    {
      q: "What official documents are required during application?",
      a: "You must upload high school transcripts (Grades 9-12), EUEE result certificate, national ID or passport copy, and a passport-size photo."
    }
  ];

  const contactData = {
    title: "Undergraduate Admissions Office",
    description: "Questions about entry requirements, deadlines, or tuition? Reach out to us.",
    email: "undergrad.admissions@uog.edu.et",
    phone: "+251 581 14 1234",
    icon: "graduation-cap",
    color: "blue"
  };

  return (
    <div className="space-y-12">
      <HeroBanner 
        title="Undergraduate Admissions" 
        subtitle="Start your engineering journey with our top-tier Bachelor of Science programs."
        breadcrumb={["Home", "Admission & Aid", "Undergraduate"]}
      />

      <div className="max-w-4xl mx-auto space-y-12 px-4">
        
        {/* Admission Timeline Banner */}
        <section className="bg-gradient-to-r from-blue-900 to-[#0F4C81] text-white p-6 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="text-amber-400" size={28} />
            <div>
              <h2 className="text-2xl font-bold">Important Admission Dates</h2>
              <p className="text-blue-100 text-sm">Key deadlines for the 2026/2027 Academic Intake</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {importantDates.map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${item.badge}`}>
                  {item.status}
                </span>
                <p className="text-sm text-gray-200 mt-2">{item.title}</p>
                <p className="text-lg font-bold text-white mt-1">{item.date}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Requirements Section */}
        <section>
          <SectionTitle 
            title="Admission Requirements" 
            subtitle="Criteria for regular and transfer students entering our BSc programs."
          />
          <ul className="space-y-3 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <li className="flex items-start gap-3 text-gray-700">
              <CheckCircle className="text-green-600 mt-1 shrink-0" size={20} />
              <span>Completion of Ethiopian University Entrance Examination (EUEE) with passing cut-off marks.</span>
            </li>
            <li className="flex items-start gap-3 text-gray-700">
              <CheckCircle className="text-green-600 mt-1 shrink-0" size={20} />
              <span>Official High School Transcript (Grades 9–12).</span>
            </li>
          </ul>
        </section>

        {/* Application Form */}
        <section className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="text-[#0F4C81]" size={28} />
            <h2 className="text-2xl font-bold text-[#0F4C81]">Online Application Portal</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none"
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] outline-none"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="inline-flex items-center gap-2 bg-[#0F4C81] hover:bg-blue-900 text-white px-6 py-3 rounded-lg font-medium transition-colors cursor-pointer"
            >
              <Send size={18} />
              Submit Application
            </button>
          </form>
        </section>

        {/* FAQ Section */}
        <section className="space-y-6">
          <SectionTitle 
            title="Frequently Asked Questions" 
            subtitle="Find quick answers to common questions regarding tuition, registration, and deadlines."
          />

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-5 flex justify-between items-center bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <span className="font-semibold text-gray-900 flex items-center gap-3">
                    <HelpCircle className="text-[#0F4C81] shrink-0" size={20} />
                    {faq.q}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="text-gray-500" size={20} />
                  ) : (
                    <ChevronDown className="text-gray-500" size={20} />
                  )}
                </button>

                {openFaq === index && (
                  <div className="px-5 pb-5 pt-2 text-gray-600 border-t border-gray-100 bg-gray-50/50 leading-relaxed text-sm">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Quick Contact */}
        <QuickContactCard card={contactData} />

      </div>
    </div>
  );
}