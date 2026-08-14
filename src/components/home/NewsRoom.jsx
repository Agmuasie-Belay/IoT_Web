import React from "react";
import { ArrowRight } from 'lucide-react';
import ResearchPhoto from "../../assets/img/Research.jpg";

const NewsData = [
  {
    newstitle: "A workshop aimed at discussing AI and EV technologies.",
    content: "The President of the University of Gondar, Dr. Asrat Atsedeweine, who opened the program with a speech, stated that Artificial Intelligence (AI) has become a major driving force that is transforming higher education institutions, industries, governments, and society around the world. He further noted that leading higher education institutions globally are rapidly advancing the use of AI in teaching, research, and innovation.",
    img: ResearchPhoto
  }
];

export default function ResearchHome() {
  const currentNews = NewsData[0];

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center px-0 py-4 gap-4 mb-2">
      {/* Common Header */}
      <h1 className="text-3xl font-bold text-left mb-4 w-full max-w-6xl">
        Latest News from Institute of Technology
      </h1>

      {/* Two-Column Content Grid */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-center gap-6">
        <div className="w-full md:w-1/2 bg-slate-50  p-0">
          <img 
            src={currentNews.img} 
            alt="Research Illustration" 
            className="w-full h-auto object-cover"
          />          
        </div> 

        <div className="w-full md:w-1/2 bg-slate-50 p-0">
          <h2 className="text-2xl font-bold mb-4 text-slate-600">
            {currentNews.newstitle}
          </h2>
          <p className="text-gray-600 leading-relaxed text-large">
            {currentNews.content}
          </p>
          <a
                href="#"
                className="inline-flex items-center mt-5 text-blue-800 font-semibold hover:text-[#FDB813] hover:underline group text-lg"
              >
                Learn More 
                <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition" />
              </a>
        </div> 
      </div>
    </div>
  );
}