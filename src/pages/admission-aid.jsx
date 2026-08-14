
import React from "react";
import { Link } from "react-router-dom";
import HeroBanner from "../components/ui/layout/HeroBanner";
import SectionTitle from "../components/ui/layout/SectionTitle";
import QuickContactCard from "../components/ui/cards/QuickContactCard";
import { GraduationCap, Award, DollarSign, ArrowRight, CheckCircle } from "lucide-react";

export default function AdmissionAid() {
  const sections = [
    {
      title: "Undergraduate Admissions",
      desc: "Discover admission criteria, entry requirements, and application procedures for BSc programs.",
      link: "/admission-aid/undergraduate",
      icon: GraduationCap,
      color: "border-blue-500 text-blue-600"
    },
    {
      title: "Postgraduate Admissions",
      desc: "Advanced entry options for Master's and Doctoral candidates looking to pursue research.",
      link: "/admission-aid/postgraduate",
      icon: GraduationCap,
      color: "border-purple-500 text-purple-600"
    },
    {
      title: "Scholarships & Financial Aid",
      desc: "Explore merit-based grants, research fellowships, and support funds for students.",
      link: "/admission-aid/scholarship",
      icon: Award,
      color: "border-green-500 text-green-600"
    },
    {
      title: "Tuition & Payment Options",
      desc: "Get details on semester tuition costs, payment schedules, and registration policies.",
      link: "/admission-aid/tuition",
      icon: DollarSign,
      color: "border-teal-500 text-teal-600"
    }
  ];

  const contactData = {
    title: "General Admission Office",
    description: "For overarching inquiries about admissions and student aid opportunities at Io T.",
    email: "admissions.iot@uog.edu.et",
    phone: "+251 581 14 1232",
    icon: "building",
    color: "blue"
  };

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <HeroBanner 
        title="Admission & Aid Overview" 
        subtitle="Your path to engineering excellence begins here. Learn about requirements, enrollment, and support."
        //breadcrumb={["Home", "Admission & Aid"]}
      />

      <div className="max-w-6xl mx-auto space-y-12 px-4">
        {/* Progressive Disclosure Card Grid */}
        <section>
          <SectionTitle 
            title="Explore Programs & Financial Services" 
            subtitle="Select a category below to view detailed requirements, forms, and procedures."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sections.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={index} 
                  className={`bg-white rounded-xl p-6 border-l-4 ${item.color.split(' ')[0]} border-t border-r border-b border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-3 rounded-lg bg-gray-50 ${item.color.split(' ')[1]}`}>
                        <IconComponent size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-6">{item.desc}</p>
                  </div>

                  <Link 
                    to={item.link} 
                    className="inline-flex items-center gap-2 font-semibold text-[#0F4C81] hover:text-blue-900 transition-colors"
                  >
                    Explore Details <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact Info */}
        <div className="pb-24 md:pb-32">
                <QuickContactCard card={contactData} />
              </div>
      </div>
    </div>
  );
}