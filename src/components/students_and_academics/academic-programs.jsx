import React, { useState } from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
//import  academics-programs.css from src/css/academic-programs.css
//import "./sidebar.css";

/*
=============================================================
 UNIVERSITY OF GONDAR
 INSTITUTE OF TECHNOLOGY
 ACADEMIC PROGRAMS
=============================================================

 Features:
 1. Undergraduate programs
 2. Graduate programs
 3. Search programs
 4. Hover program information
 5. Program duration
 6. Number of semesters
 7. Click program -> program details page
=============================================================
*/


/* ============================================================
   UNDERGRADUATE PROGRAMS
   Replace these example programs with your official UoG data.
============================================================ */




{/* <aside className="sidebar"> 

      <NavLink
        to="/students-academics/academic-programs"
        className="sidebar-link"
      >
        Academic Programs
      </NavLink>

      <NavLink
        to="/students-academics/student-services"
        className="sidebar-link"
      >
        Student Services
      </NavLink>

      <NavLink
        to="/students-academics/academic-calendar"
        className="sidebar-link"
      >
        Academic Calendar
      </NavLink>

    </aside>*/}

    
  




const undergraduatePrograms = [

  {
    id: "computer-engineering",
    name: "Computer Engineering",
    school: "School of Electrical and Computer Engineering",
    degree: "B.Sc.",
    years: 5,
    semesters: 10,

    description:
      "The Computer Engineering program prepares students in computer hardware, software, embedded systems, computer networks, artificial intelligence and digital systems."
  },

  {
    id: "electrical-engineering",
    name: "Electrical Engineering",
    school: "School of Electrical and Computer Engineering",
    degree: "B.Sc.",
    years: 5,
    semesters: 10,

    description:
      "The Electrical Engineering program provides knowledge and practical skills in electrical power systems, electronics, control systems and electrical technologies."
  },

  {
    id: "civil-engineering",
    name: "Civil Engineering",
    school: "School of Civil Engineering",
    degree: "B.Sc.",
    years: 5,
    semesters: 10,

    description:
      "The Civil Engineering program prepares students in structural engineering, construction, transportation, geotechnical engineering and water resources."
  },

  {
    id: "mechanical-engineering",
    name: "Mechanical Engineering",
    school: "School of Mechanical Engineering",
    degree: "B.Sc.",
    years: 5,
    semesters: 10,

    description:
      "The Mechanical Engineering program focuses on machine design, manufacturing, thermal systems, mechanical systems and industrial engineering."
  },

  {
    id: "architecture",
    name: "Architecture",
    school: "School of Architecture",
    degree: "B.Sc.",
    years: 5,
    semesters: 10,

    description:
      "The Architecture program develops knowledge and practical skills in architectural design, building technology, planning and sustainable development."
  },

  {
    id: "water-resources-engineering",
    name: "Water Resources Engineering",
    school: "School of Civil Engineering",
    degree: "B.Sc.",
    years: 5,
    semesters: 10,

    description:
      "The Water Resources Engineering program focuses on water supply, hydrology, hydraulic systems, irrigation and water resource management."
  }

];


/* ============================================================
   GRADUATE PROGRAMS
============================================================ */

const graduatePrograms = [

  {
    id: "computer-engineering-msc",
    name: "Computer Engineering",
    school: "School of Electrical and Computer Engineering",
    degree: "M.Sc.",
    years: 2,
    semesters: 4,

    description:
      "The MSc Computer Engineering program provides advanced study and research in computer architecture, embedded systems, artificial intelligence, networks and advanced computing."
  },

  {
    id: "electrical-engineering-msc",
    name: "Electrical Engineering",
    school: "School of Electrical and Computer Engineering",
    degree: "M.Sc.",
    years: 2,
    semesters: 4,

    description:
      "The MSc Electrical Engineering program provides advanced knowledge and research skills in electrical systems, power engineering, electronics and control."
  },

  {
    id: "structural-engineering-msc",
    name: "Structural Engineering",
    school: "School of Civil Engineering",
    degree: "M.Sc.",
    years: 2,
    semesters: 4,

    description:
      "The MSc Structural Engineering program focuses on advanced structural analysis, design, construction materials and structural systems."
  },

  {
    id: "construction-engineering-msc",
    name: "Construction Engineering",
    school: "School of Civil Engineering",
    degree: "M.Sc.",
    years: 2,
    semesters: 4,

    description:
      "The graduate program provides advanced knowledge in construction management, construction technology, project planning and engineering management."
  },

  {
    id: "mechanical-engineering-msc",
    name: "Mechanical Engineering",
    school: "School of Mechanical Engineering",
    degree: "M.Sc.",
    years: 2,
    semesters: 4,

    description:
      "The MSc Mechanical Engineering program provides advanced knowledge in mechanical systems, manufacturing, thermal engineering and machine design."
  }

];


/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function AcademicPrograms() {


  /* ----------------------------------------------------------
     Active category
  ---------------------------------------------------------- */

  const [activeCategory, setActiveCategory] =
    useState("undergraduate");


  /* ----------------------------------------------------------
     Search text
  ---------------------------------------------------------- */

  const [searchTerm, setSearchTerm] =
    useState("");


  /* ----------------------------------------------------------
     Hovered program
  ---------------------------------------------------------- */

  const [hoveredProgram, setHoveredProgram] =
    useState(null);


  /* ----------------------------------------------------------
     Determine which programs to display
  ---------------------------------------------------------- */

  const programs =
    activeCategory === "undergraduate"
      ? undergraduatePrograms
      : graduatePrograms;


  /* ----------------------------------------------------------
     Search/filter programs
  ---------------------------------------------------------- */

  const filteredPrograms = programs.filter((program) => {

    const search = searchTerm
      .toLowerCase()
      .trim();

    if (!search) {
      return true;
    }

    return (

      program.name
        .toLowerCase()
        .includes(search)

      ||

      program.school
        .toLowerCase()
        .includes(search)

      ||

      program.description
        .toLowerCase()
        .includes(search)

    );

  });


  /* ----------------------------------------------------------
     Program counts
  ---------------------------------------------------------- */

  const undergraduateCount =
    undergraduatePrograms.length;

  const graduateCount =
    graduatePrograms.length;


  return (

    <main className="min-h-screen bg-[#f7f7f5] text-[#1d2328]">


      {/* ======================================================
          HERO SECTION
      ====================================================== */}

      <section className="bg-[#0f4c81] text-white border-b-4 border-[#fdb813]">

        <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-16">

          <p className="text-[#fdb813] text-xs md:text-sm font-bold tracking-[3px] uppercase">

            University of Gondar

          </p>


          <h1 className="mt-4 text-5xl md:text-7xl font-normal leading-tight font-serif">

            Academic Programs

          </h1>


          <p className="mt-5 max-w-3xl text-blue-100 text-base md:text-lg leading-8">

            Explore undergraduate and graduate academic programs
            offered by the University of Gondar Institute of Technology.

          </p>

        </div>

      </section>


      {/* ======================================================
          THREE COLUMN CONTROL AREA
      ====================================================== */}

      <section className="bg-white border-b border-gray-200">

        <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-8">


          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">


            {/* ==================================================
                UNDERGRADUATE
            ================================================== */}

            <button
              type="button"

              onClick={() => {

                setActiveCategory("undergraduate");

                setSearchTerm("");

                setHoveredProgram(null);

              }}

              className={`relative text-left min-h-[250px] p-7 border transition-all duration-300
              
              ${
                activeCategory === "undergraduate"

                  ? "bg-[#0f4c81] border-[#0f4c81] text-white shadow-xl"

                  : "bg-white border-gray-300 hover:border-[#0f4c81] hover:-translate-y-1 hover:shadow-lg"
              }`}
            >

              <div className="flex justify-between items-start">

                <span
                  className={`text-xs tracking-[2px]
                  ${
                    activeCategory === "undergraduate"
                      ? "text-[#fdb813]"
                      : "text-gray-500"
                  }`}
                >
            
                </span>


                {activeCategory === "undergraduate" && (

                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#fdb813] text-[#0f4c81] font-bold">

                    ✓

                  </span>

                )}

              </div>


              <div className="mt-12">

                <p
                  className={`text-xs font-bold tracking-[2px]
                  ${
                    activeCategory === "undergraduate"
                      ? "text-[#fdb813]"
                      : "text-[#0f4c81]"
                  }`}
                >
                  BACHELOR PROGRAMS
                </p>


                <h2 className="mt-2 text-3xl font-normal font-serif">

                  Undergraduate

                </h2>


                <p
                  className={`mt-3 max-w-sm text-sm leading-6
                  ${
                    activeCategory === "undergraduate"
                      ? "text-blue-100"
                      : "text-gray-600"
                  }`}
                >

                  Explore undergraduate programs
                  and bachelor's degree opportunities.

                </p>

              </div>


              <div
                className={`absolute bottom-6 right-5 text-3xl font-serif
                ${
                  activeCategory === "undergraduate"
                    ? "text-[#fdb813]"
                    : "text-[#0f4c81]"
                }`}
              >

                {undergraduateCount}

                <span
                  className={`ml-2 text-xs font-sans
                  ${
                    activeCategory === "undergraduate"
                      ? "text-blue-100"
                      : "text-gray-500"
                  }`}
                >
                  Programs
                </span>

              </div>

            </button>


            {/* ==================================================
                GRADUATE
            ================================================== */}

            <button
              type="button"

              onClick={() => {

                setActiveCategory("graduate");

                setSearchTerm("");

                setHoveredProgram(null);

              }}

              className={`relative text-left min-h-[250px] p-7 border transition-all duration-300

              ${
                activeCategory === "graduate"

                  ? "bg-[#17324d] border-[#17324d] text-white shadow-xl"

                  : "bg-white border-gray-300 hover:border-[#17324d] hover:-translate-y-1 hover:shadow-lg"
              }`}
            >

              <div className="flex justify-between items-start">

                <span
                  className={`text-xs tracking-[2px]
                  ${
                    activeCategory === "graduate"
                      ? "text-[#fdb813]"
                      : "text-gray-500"
                  }`}
                >
                
                </span>


                {activeCategory === "graduate" && (

                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#fdb813] text-[#17324d] font-bold">

                    ✓

                  </span>

                )}

              </div>


              <div className="mt-12">

                <p
                  className={`text-xs font-bold tracking-[2px]
                  ${
                    activeCategory === "graduate"
                      ? "text-[#fdb813]"
                      : "text-[#17324d]"
                  }`}
                >
                  ADVANCED PROGRAMS
                </p>


                <h2 className="mt-2 text-3xl font-normal font-serif">

                  Graduate

                </h2>


                <p
                  className={`mt-1 max-w-sm text-sm leading-6
                  ${
                    activeCategory === "graduate"
                      ? "text-blue-100"
                      : "text-gray-600"
                  }`}
                >

                  Explore master's, doctoral and
                  advanced academic programs.

                </p>

              </div>


              <div
                className={`absolute bottom-3 right-4 text-3xl font-serif
                ${
                  activeCategory === "graduate"
                    ? "text-[#fdb813]"
                    : "text-[#17324d]"
                }`}
              >

                {graduateCount}

                <span
                  className={`ml-2 text-xs font-sans
                  ${
                    activeCategory === "graduate"
                      ? "text-blue-100"
                      : "text-gray-500"
                  }`}
                >
                  Programs
                </span>

              </div>

            </button>


            {/* ==================================================
                SEARCH
            ================================================== */}

            <div className="relative min-h-[250px] p-7 bg-[#f1f4f6] border border-gray-300">

              <span className="text-xs tracking-[2px] text-gray-500">
              
              </span>


              <div className="mt-9">

                <p className="text-[#0f4c81] text-xs font-bold tracking-[2px]">

                  FIND A PROGRAM

                </p>


                <h2 className="mt-2 text-3xl font-normal font-serif text-[#1d2328]">

                  Search

                </h2>


                <p className="mt-0 max-w-sm text-sm leading-5 text-gray-600">

                  Search programs by name, school
                  or description.

                </p>

              </div>


              {/* Search Input */}

              <div className="absolute left-7 right-7 bottom-5">

                <div className="relative">

                  <input
                    type="text"

                    value={searchTerm}

                    onChange={(event) =>
                      setSearchTerm(event.target.value)
                    }

                    placeholder="Search programs..."

                    className="
                      w-full
                      h-14
                      pl-5
                      pr-14
                      rounded-full
                      border
                      border-gray-400
                      bg-white
                      text-gray-800
                      outline-none
                      focus:border-[#0f4c81]
                      focus:ring-2
                      focus:ring-[#0f4c81]/20
                    "
                  />


                  <span className="
                    absolute
                    right-5
                    top-1/2
                    -translate-y-1/2
                    text-xl
                    text-[#0f4c81]
                  ">

                    🔍

                  </span>

                </div>

              </div>

            </div>


          </div>

        </div>

      </section>


      {/* ======================================================
          PROGRAM LIST
      ====================================================== */}

      <section className="py-16 md:py-20">

        <div className="max-w-[1500px] mx-auto px-6 md:px-10">


          {/* ==================================================
              LIST HEADER
          ================================================== */}

          <div className="flex flex-col md:flex-row md:items-end md:justify-between border-b-4 border-[#222] pb-6">

            <div>

              <p className="text-[#0f4c81] text-xs font-bold tracking-[2px]">

                {activeCategory === "undergraduate"
                  ? "BACHELOR PROGRAMS"
                  : "GRADUATE PROGRAMS"}

              </p>


              <h2 className="mt-2 text-4xl md:text-5xl font-normal font-serif">

                {activeCategory === "undergraduate"
                  ? "Undergraduate Programs"
                  : "Graduate Programs"}

              </h2>

            </div>


            <div className="mt-5 md:mt-0 text-[#0f4c81] font-serif text-3xl">

              {filteredPrograms.length}

              <span className="ml-2 text-sm font-sans text-gray-500">

                Programs

              </span>

            </div>

          </div>


          {/* ==================================================
              SEARCH STATUS
          ================================================== */}

          {searchTerm && (

            <div className="mt-5 flex flex-wrap items-center gap-3 p-4 bg-[#eaf1f7] text-[#0f4c81]">

              <span>
                Search results for:
              </span>


              <strong>
                "{searchTerm}"
              </strong>


              <button
                type="button"

                onClick={() => setSearchTerm("")}

                className="
                  ml-auto
                  px-4
                  py-2
                  text-xs
                  font-semibold
                  bg-[#0f4c81]
                  text-white
                  hover:bg-[#17324d]
                "
              >

                Clear Search

              </button>

            </div>

          )}


          {/* ==================================================
              TABLE HEADER
          ================================================== */}

          <div className="
            hidden
            md:grid
            grid-cols-[minmax(0,1fr)_160px_180px]
            gap-6
            px-6
            py-5
            border-b
            border-gray-400
            text-xs
            tracking-[1px]
            text-gray-600
          ">

            <span>
              PROGRAM NAME
            </span>

            <span>
              DEGREE
            </span>

            <span>
              DURATION
            </span>

          </div>


          {/* ==================================================
              PROGRAM ITEMS
          ================================================== */}

          <div>

            {filteredPrograms.length > 0 ? (

              filteredPrograms.map((program) => (

                <Link

                  key={program.id}

                  to={`/academics/programs/${program.id}`}

                  onMouseEnter={() =>
                    setHoveredProgram(program.id)
                  }

                  onMouseLeave={() =>
                    setHoveredProgram(null)
                  }

                  className="
                    group
                    relative
                    block
                    md:grid
                    md:grid-cols-[minmax(0,1fr)_160px_180px]
                    gap-6
                    px-6
                    py-7
                    border-b
                    border-gray-400
                    no-underline
                    transition-all
                    duration-300
                    hover:bg-[#0f4c81]
                    hover:text-white
                    hover:px-8
                  "
                >


                  {/* ==================================================
                      PROGRAM INFORMATION
                  ================================================== */}

                  <div>

                    <div className="flex items-start justify-between">

                      <div>

                        <h3 className="
                          text-2xl
                          md:text-4xl
                          font-normal
                          font-serif
                          leading-tight
                          text-[#1d2328]
                          group-hover:text-[#fdb813]
                          transition-colors
                          duration-200
                        ">

                          {program.name}

                        </h3>


                        <p className="
                          mt-2
                          text-xs
                          md:text-sm
                          text-gray-500
                          group-hover:text-blue-100
                        ">

                          {program.school}

                        </p>

                      </div>


                      {/* Mobile Arrow */}

                      <span className="
                        md:hidden
                        text-2xl
                        text-[#fdb813]
                      ">

                        →

                      </span>

                    </div>


                    {/* ==================================================
                        HOVER INFORMATION
                    ================================================== */}

                    {hoveredProgram === program.id && (

                      <div className="
                        mt-5
                        max-w-3xl
                        animate-[fadeIn_0.25s_ease-in-out]
                      ">

                        <p className="
                          text-sm
                          leading-7
                          text-blue-50
                        ">

                          {program.description}

                        </p>


                        <div className="
                          mt-4
                          flex
                          flex-wrap
                          gap-3
                        ">


                          {/* Duration */}
{/* 
                          <span className="
                            px-4
                            py-2
                            border
                            border-blue-300
                            text-xs
                            text-white
                          ">

                            <strong className="text-[#fdb813]">
                              Duration:
                            </strong>

                            {" "}

                            {program.years} Years

                          </span> */}
                          
                        
                          {/* Semesters */}

                          {/* <span className="
                            px-4
                            py-2
                            border
                            border-blue-300
                            text-xs
                            text-white
                          ">

                            <strong className="text-[#fdb813]">
                              Semesters:
                            </strong>

                            {" "}

                            {program.semesters}

                          </span> */}
                          
                          
                          {/* Degree */}

                          {/* <span className="
                            px-4
                            py-2
                            border
                            border-blue-300
                            text-xs
                            text-white
                          "> 

                            <strong className="text-[#fdb813]">
                              Degree:
                            </strong>

                            {" "}

                            {program.degree}

                          </span> */}

                        </div>


                        <p className="
                          mt-4
                          text-[#fdb813]
                          text-xs
                          font-semibold
                          tracking-wide
                        ">

                          Click to view complete program information →

                        </p>

                      </div>

                    )}

                  </div>


                  {/* ==================================================
                      DEGREE
                  ================================================== */}

                  <div className="
                    hidden
                    md:flex
                    items-center
                    text-xl
                    font-serif
                    text-[#0f4c81]
                    group-hover:text-white
                  ">

                    {program.degree}

                  </div>


                  {/* ==================================================
                      DURATION
                  ================================================== */}

                  <div className="
                    hidden
                    md:flex
                    flex-col
                    justify-center
                  ">

                    <strong className="
                      text-2xl
                      font-normal
                      font-serif
                      text-[#0f4c81]
                      group-hover:text-white
                    ">

                      {program.years}

                    </strong>


                    <span className="
                      text-xs
                      text-gray-500
                      group-hover:text-blue-100
                    ">

                      Years

                    </span>


                    <span className="
                      mt-1
                      text-xs
                      text-gray-500
                      group-hover:text-blue-100
                    ">

                      {program.semesters} Semesters

                    </span>

                  </div>


                  {/* ==================================================
                      DESKTOP ARROW
                  ================================================== */}

                  <span className="
                    hidden
                    md:block
                    absolute
                    right-5
                    top-1/2
                    -translate-y-1/2
                    translate-x-3
                    opacity-0
                    text-3xl
                    text-[#fdb813]
                    transition-all
                    duration-300
                    group-hover:opacity-100
                    group-hover:translate-x-0
                  ">

                    →

                  </span>


                </Link>

              ))

            ) : (

              /* ==================================================
                 NO SEARCH RESULTS
              ================================================== */

              <div className="
                py-24
                text-center
                border-b
                border-gray-400
              ">

                <div className="text-5xl">
                  🔍
                </div>


                <h3 className="
                  mt-5
                  text-3xl
                  font-normal
                  font-serif
                ">

                  No Programs Found

                </h3>


                <p className="
                  mt-3
                  text-gray-500
                ">

                  No programs match your search.

                </p>


                <button
                  type="button"

                  onClick={() => setSearchTerm("")}

                  className="
                    mt-6
                    px-6
                    py-3
                    bg-[#0f4c81]
                    text-white
                    text-sm
                    font-semibold
                    hover:bg-[#17324d]
                  "
                >

                  Show All Programs

                </button>

              </div>

            )}

          </div>

        </div>

      </section>


      {/* ======================================================
          FOOTER / QUICK LINKS
      ====================================================== */}

      <section className="
        bg-[#0f4c81]
        text-white
        py-14
      ">

        <div className="
          max-w-[1500px]
          mx-auto
          px-6
          md:px-10
        ">

          <div className="
            flex
            flex-col
            md:flex-row
            md:items-center
            md:justify-between
            gap-6
          ">

            <div>

              <p className="
                text-[#fdb813]
                text-xs
                font-bold
                tracking-[2px]
              ">

                INSTITUTE OF TECHNOLOGY

              </p>


              <h2 className="
                mt-2
                text-3xl
                font-normal
                font-serif
              ">

                Academic Resources

              </h2>

            </div>


            <div className="
              flex
              flex-wrap
              gap-3
            ">

              <Link
                to="/admission"
                className="
                  px-5
                  py-3
                  bg-[#fdb813]
                  text-[#0f4c81]
                  text-sm
                  font-semibold
                  hover:bg-white
                  transition
                "
              >

                Admission

              </Link>


              <Link
                to="/academic-calendar"
                className="
                  px-5
                  py-3
                  border
                  border-white
                  text-white
                  text-sm
                  font-semibold
                  hover:bg-white
                  hover:text-[#0f4c81]
                  transition
                "
              >

                Academic Calendar

              </Link>


              <Link
                to="/student-resources"
                className="
                  px-5
                  py-3
                  border
                  border-white
                  text-white
                  text-sm
                  font-semibold
                  hover:bg-white
                  hover:text-[#0f4c81]
                  transition
                "
              >

                Student Resources

              </Link>

            </div>

          </div>

        </div>

      </section>


    </main>

  );
}
