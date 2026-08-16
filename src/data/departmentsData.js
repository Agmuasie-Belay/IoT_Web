import civilHero from "../assets/departmentImages/civil_eng_hero.png";
import hydraulicHero from "../assets/departmentImages/hyd_eng_hero.png";
import electricalHero from "../assets/departmentImages/elec_eng_hero.png";
import mechanicalHero from "../assets/departmentImages/elec_eng_hero.png";
import industrialHero from "../assets/departmentImages/elec_eng_hero.png";
import chemicalHero from "../assets/departmentImages/elec_eng_hero.png";
import materialsHero from "../assets/departmentImages/elec_eng_hero.png";
import biomedicalHero from "../assets/departmentImages/elec_eng_hero.png";
import architectureHero from "../assets/departmentImages/arch_eng_hero.png";

export const departments = [
  // =========================================================
  // 1. CIVIL ENGINEERING
  // =========================================================
  {
    id: 1,
    slug: "civil-environmental-engineering",
    name: "Department of Civil Engineering",
    shortName: "Civil & Environmental Engineering",

    description:
      "Designing resilient infrastructure and environmental systems for a changing planet and growing communities.",

    school: "School of Civil and Hydraulic Engineering",
    facultyName: "Faculty of Civil and Environmental Engineering",

    heroImage: civilHero,

    icon: "fa-solid fa-city",
    badge: "Impact",

    // -------------------------------------------------------
    // ABOUT
    // -------------------------------------------------------
    about: {
      title:
        "Building resilient infrastructure for sustainable communities",

      paragraphs: [
        "The Department of Civil Engineering is dedicated to educating engineers who can design, construct, manage, and maintain the infrastructure required for safe, productive, and sustainable communities.",

        "The department combines fundamental engineering principles with practical learning, laboratory work, field experience, engineering design, and project-based education. Students develop the technical and analytical capabilities required to solve complex infrastructure and environmental problems.",

        "Through education, research, innovation, and professional engagement, the department contributes to the development of resilient infrastructure and sustainable solutions in construction, structural systems, transportation, water, and environmental engineering.",
      ],
    },

    // -------------------------------------------------------
    // MISSION
    // -------------------------------------------------------
    mission:
      "To provide high-quality civil engineering education, conduct relevant research, foster innovation, and develop competent, ethical, and socially responsible engineers capable of addressing infrastructure and environmental challenges.",

    // -------------------------------------------------------
    // VISION
    // -------------------------------------------------------
    vision:
      "To become a leading center of civil engineering education, research, innovation, and professional development recognized for its contribution to sustainable infrastructure and national development.",

    // -------------------------------------------------------
    // ACADEMIC FOCUS
    // -------------------------------------------------------
    academicFocus: {
      eyebrow: "Academic Excellence",

      title:
        "Learning that connects engineering theory with practice",

      description:
        "The department provides a rigorous academic environment that combines engineering theory, practical experimentation, design, field work, and problem-solving.",

      areas: [
        {
          title: "Quality Engineering Education",
          description:
            "Developing strong foundations in civil engineering principles through classroom instruction, laboratory work, field experience, and design projects.",
        },
        {
          title: "Research & Innovation",
          description:
            "Developing practical engineering solutions for infrastructure, construction, transportation, water, and environmental challenges.",
        },
        {
          title: "Professional Development",
          description:
            "Preparing graduates with technical, analytical, communication, leadership, and project management capabilities.",
        },
      ],
    },

    // -------------------------------------------------------
    // RESEARCH
    // -------------------------------------------------------
    research: {
      eyebrow: "Research & Innovation",

      title:
        "Engineering knowledge for resilient infrastructure",

      description:
        "Research activities address infrastructure development, construction technologies, structural systems, transportation, water resources, and environmental sustainability.",

      areas: [
        {
          title: "Structural Engineering",
          description:
            "Research in structural analysis, design, materials, earthquake resilience, and sustainable structural systems.",
        },
        {
          title: "Transportation Engineering",
          description:
            "Research focused on roads, transportation systems, mobility, traffic management, and sustainable transport infrastructure.",
        },
        {
          title: "Construction & Infrastructure",
          description:
            "Research on construction technologies, project management, infrastructure planning, materials, and resilient construction.",
        },
      ],
    },

    // -------------------------------------------------------
    // ENGAGEMENT
    // -------------------------------------------------------
    engagement: {
      eyebrow: "Engagement & Impact",

      title:
        "Connecting engineering education with society",

      paragraphs: [
        "The department works with industry, government institutions, professional organizations, communities, and development partners to ensure that engineering education and research respond to real infrastructure needs.",

        "Students gain exposure to practical engineering through field visits, internships, design projects, community engagement, research activities, and industry-oriented projects.",
      ],
    },

    // -------------------------------------------------------
    // PROGRAMS
    // -------------------------------------------------------
    programs: [
      "BSc in Civil Engineering",
      "MSc in Civil Engineering",
    ],

    // -------------------------------------------------------
    // STUDENT EXPERIENCE
    // -------------------------------------------------------
    studentExperience: {
      eyebrow: "Student Experience",

      title:
        "Preparing future engineers for meaningful careers",

      description:
        "Students develop technical competence, engineering judgment, creativity, teamwork, and professional responsibility through academic and practical experiences.",

      areas: [
        "Practical Learning",
        "Engineering Design Projects",
        "Research Opportunities",
        "Career Preparation",
      ],
    },

    // -------------------------------------------------------
    // CAREER
    // -------------------------------------------------------
    career: {
      title:
        "Career opportunities for graduates",

      description:
        "Graduates can pursue careers in construction, infrastructure development, consulting, government, project management, research, and related engineering industries.",

      areas: [
        "Structural Engineering",
        "Construction Engineering",
        "Transportation Engineering",
        "Infrastructure Development",
        "Engineering Consultancy",
        "Project Management",
      ],
    },

    // -------------------------------------------------------
    // STATS
    // -------------------------------------------------------
    stats: {
      students: 395,
      faculty: 36,
      programs: 4,
      researchProjects: 12,
    },
  },


  // =========================================================
  // 2. HYDRAULIC ENGINEERING
  // =========================================================
  {
    id: 2,
    slug: "hydraulic-engineering",
    name: "Department of Hydraulic Engineering",
    shortName: "Hydraulic Engineering",

    description:
      "Specializing in water resources, flood control, hydraulic infrastructure, and sustainable water management.",

    school: "School of Civil and Hydraulic Engineering",
    facultyName: "Faculty of Civil and Environmental Engineering",

    heroImage: hydraulicHero,

    icon: "fa-solid fa-water",
    badge: "Water",

    about: {
      title:
        "Engineering sustainable solutions for water and hydraulic systems",

      paragraphs: [
        "The Department of Hydraulic Engineering focuses on the planning, design, development, operation, and management of water resources and hydraulic infrastructure.",

        "The department provides students with strong foundations in fluid mechanics, hydrology, hydraulics, water resources systems, irrigation, drainage, and hydraulic structures.",

        "Through education and research, the department contributes to sustainable water management, flood protection, irrigation development, hydropower, and resilient water infrastructure.",
      ],
    },

    mission:
      "To educate competent hydraulic engineers, conduct applied research, and develop sustainable water-resource solutions that contribute to economic development, environmental protection, and community wellbeing.",

    vision:
      "To become a leading center of hydraulic engineering education, research, innovation, and sustainable water-resource development.",

    academicFocus: {
      eyebrow: "Academic Excellence",

      title:
        "Developing engineers for a water-secure future",

      description:
        "Students develop strong theoretical and practical knowledge in water resources, hydraulics, hydrology, irrigation, drainage, and hydraulic infrastructure.",

      areas: [
        {
          title: "Water Resources",
          description:
            "Understanding the assessment, planning, allocation, and sustainable management of water resources.",
        },
        {
          title: "Hydraulic Systems",
          description:
            "Designing and analyzing hydraulic structures, pipelines, channels, and water conveyance systems.",
        },
        {
          title: "Practical Engineering",
          description:
            "Combining laboratory experimentation, field work, modeling, and engineering design.",
        },
      ],
    },

    research: {
      eyebrow: "Research & Innovation",

      title:
        "Advancing sustainable water-resource engineering",

      description:
        "Research addresses water availability, hydraulic infrastructure, flood management, irrigation, hydropower, and climate-resilient water systems.",

      areas: [
        {
          title: "Water Resources Management",
          description:
            "Research focused on sustainable allocation, planning, modeling, and management of water resources.",
        },
        {
          title: "Hydraulic Structures",
          description:
            "Research in dams, canals, spillways, pipelines, drainage systems, and other hydraulic infrastructure.",
        },
        {
          title: "Flood & Climate Resilience",
          description:
            "Developing engineering approaches for flood management and climate-resilient water infrastructure.",
        },
      ],
    },

    engagement: {
      eyebrow: "Engagement & Impact",

      title:
        "Supporting sustainable water development",

      paragraphs: [
        "The department collaborates with government institutions, water agencies, development organizations, industry, and communities on water-resource and hydraulic engineering challenges.",

        "Students gain practical exposure through field studies, laboratory experiments, design projects, internships, and research activities.",
      ],
    },

    programs: [
      "BSc in Hydraulic Engineering",
      "MSc in Hydraulic Engineering",
    ],

    studentExperience: {
      eyebrow: "Student Experience",

      title:
        "Preparing engineers to solve water challenges",

      description:
        "Students develop practical and analytical capabilities required to plan, design, operate, and manage water systems and hydraulic infrastructure.",

      areas: [
        "Hydraulic Laboratory Work",
        "Field Studies",
        "Water Resources Projects",
        "Research Opportunities",
      ],
    },

    career: {
      title:
        "Career opportunities for graduates",

      description:
        "Graduates can work in water resources, irrigation, hydropower, flood management, hydraulic infrastructure, consulting, research, and government institutions.",

      areas: [
        "Water Resources",
        "Hydropower",
        "Irrigation Engineering",
        "Hydraulic Design",
        "Flood Management",
        "Water Consultancy",
      ],
    },

    stats: {
      students: 140,
      faculty: 18,
      programs: 3,
      researchProjects: 8,
    },
  },


  // =========================================================
  // 3. ELECTRICAL & COMPUTER ENGINEERING
  // =========================================================
  {
    id: 3,
    slug: "electrical-engineering",
    name: "Department of Electrical and Computer Engineering",
    shortName: "Electrical Engineering",

    description:
      "Inventing the future of electronics, photonics, signal processing, computing, automation, and energy conversion systems.",

    school: "School of Electrical and Computer Engineering",
    facultyName: "Faculty of Electrical and Computer Engineering",

    heroImage: electricalHero,

    icon: "fa-solid fa-bolt",
    badge: "Pioneering",

    about: {
      title:
        "Engineering the technologies that power the modern world",

      paragraphs: [
        "The Department of Electrical and Computer Engineering provides education and research across electrical systems, electronics, computing, automation, communication, control, and emerging technologies.",

        "Students develop strong foundations in mathematics, engineering science, programming, circuit theory, electronics, electrical systems, control, computing, and system design.",

        "The department promotes innovation and research in areas that support digital transformation, intelligent systems, sustainable energy, automation, communication, and modern technological development.",
      ],
    },

    mission:
      "To provide excellent electrical and computer engineering education, conduct innovative research, and develop competent professionals capable of designing technologies that address societal and industrial challenges.",

    vision:
      "To become a leading center of electrical and computer engineering education, research, innovation, and technological development.",

    academicFocus: {
      eyebrow: "Academic Excellence",

      title:
        "Building the engineers behind modern technology",

      description:
        "The department combines engineering theory with laboratory experimentation, programming, simulation, system design, and practical problem-solving.",

      areas: [
        {
          title: "Electrical Systems",
          description:
            "Developing expertise in electrical machines, power systems, electrical installations, energy conversion, and related technologies.",
        },
        {
          title: "Control & Automation",
          description:
            "Applying control theory, automation, robotics, embedded systems, and intelligent technologies.",
        },
        {
          title: "Computing & Electronics",
          description:
            "Developing capabilities in electronics, computer systems, embedded technologies, programming, and digital systems.",
        },
      ],
    },

    research: {
      eyebrow: "Research & Innovation",

      title:
        "Creating intelligent and sustainable technologies",

      description:
        "Research activities address energy, control, automation, electronics, computing, communication, embedded systems, and intelligent engineering technologies.",

      areas: [
        {
          title: "Power & Renewable Energy",
          description:
            "Research in power systems, renewable energy, energy conversion, smart grids, and sustainable energy technologies.",
        },
        {
          title: "Control & Automation",
          description:
            "Research in advanced control, robotics, automation, optimization, and intelligent systems.",
        },
        {
          title: "Electronics & Computing",
          description:
            "Research in electronics, embedded systems, computing, communication, signal processing, and digital technologies.",
        },
      ],
    },

    engagement: {
      eyebrow: "Engagement & Impact",

      title:
        "Connecting engineering innovation with industry",

      paragraphs: [
        "The department promotes collaboration with technology companies, energy organizations, manufacturing industries, government institutions, and research organizations.",

        "Students participate in engineering projects, laboratory work, internships, competitions, research, innovation activities, and technology development initiatives.",
      ],
    },

    programs: [
      "BSc in Electrical Engineering",
      "MSc in Electrical Engineering",
    ],

    studentExperience: {
      eyebrow: "Student Experience",

      title:
        "Preparing engineers for the technologies of tomorrow",

      description:
        "Students develop technical competence, creativity, analytical thinking, system design capabilities, programming skills, and professional responsibility.",

      areas: [
        "Laboratory Learning",
        "Engineering Projects",
        "Innovation & Research",
        "Career Preparation",
      ],
    },

    career: {
      title:
        "Career opportunities for graduates",

      description:
        "Graduates can pursue careers across energy, manufacturing, automation, telecommunications, electronics, technology, consulting, and research.",

      areas: [
        "Power Engineering",
        "Control & Automation",
        "Electronics",
        "Telecommunications",
        "Renewable Energy",
        "Engineering Consultancy",
      ],
    },

    stats: {
      students: 490,
      faculty: 44,
      programs: 4,
      researchProjects: 15,
    },
  },


  // =========================================================
  // 4. MECHANICAL ENGINEERING
  // =========================================================
  {
    id: 8,
    slug: "mechanical-engineering",
    name: "Department of Mechanical Engineering",
    shortName: "Mechanical Engineering",

    description:
      "Creating machines, robotics, thermal systems, manufacturing technologies, and mechanical solutions that define modern industry.",

    school: "School of Mechanical and Industrial Engineering",
    facultyName: "Faculty of Mechanical and Industrial Engineering",

    heroImage: mechanicalHero,

    icon: "fa-solid fa-gears",
    badge: "Core",

    about: {
      title:
        "Designing the machines and systems that drive industry",

      paragraphs: [
        "The Department of Mechanical Engineering provides education and research in mechanical systems, manufacturing, thermal sciences, energy systems, machine design, materials, and emerging technologies.",

        "Students develop strong analytical and practical capabilities through engineering design, laboratory experimentation, computer-aided engineering, manufacturing practice, and project-based learning.",

        "The department supports industrial development through research and innovation in machinery, manufacturing, energy, automation, thermal systems, and mechanical technologies.",
      ],
    },

    mission:
      "To provide high-quality mechanical engineering education and research while developing innovative professionals capable of solving complex industrial and technological challenges.",

    vision:
      "To become a leading center of mechanical engineering education, research, innovation, and industrial development.",

    academicFocus: {
      eyebrow: "Academic Excellence",

      title:
        "Designing, analyzing, and improving mechanical systems",

      description:
        "Students gain theoretical and practical knowledge in machine design, manufacturing, thermal systems, mechanics, materials, and engineering analysis.",

      areas: [
        {
          title: "Machine Design",
          description:
            "Developing knowledge and skills in mechanical design, analysis, materials, mechanisms, and machine systems.",
        },
        {
          title: "Thermal & Energy Systems",
          description:
            "Understanding thermodynamics, heat transfer, fluid systems, energy conversion, and thermal technologies.",
        },
        {
          title: "Manufacturing",
          description:
            "Developing expertise in manufacturing processes, production technologies, automation, and industrial systems.",
        },
      ],
    },

    research: {
      eyebrow: "Research & Innovation",

      title:
        "Advancing mechanical technologies for industry",

      description:
        "Research focuses on mechanical systems, manufacturing, energy, automation, materials, thermal systems, and industrial technologies.",

      areas: [
        {
          title: "Advanced Manufacturing",
          description:
            "Research in modern manufacturing processes, automation, production technologies, and digital manufacturing.",
        },
        {
          title: "Energy Systems",
          description:
            "Research in thermal systems, energy conversion, renewable energy, and energy efficiency.",
        },
        {
          title: "Robotics & Automation",
          description:
            "Research in robotics, mechatronics, intelligent machines, and automated mechanical systems.",
        },
      ],
    },

    engagement: {
      eyebrow: "Industry & Impact",

      title:
        "Strengthening the connection between engineering and industry",

      paragraphs: [
        "The department promotes collaboration with manufacturing companies, industrial organizations, technology firms, government institutions, and professional bodies.",

        "Students gain industrial exposure through internships, laboratory work, manufacturing projects, engineering competitions, and practical design activities.",
      ],
    },

    programs: [
      "BSc in Mechanical Engineering",
      "MSc in Mechanical Engineering",
    ],

    studentExperience: {
      eyebrow: "Student Experience",

      title:
        "Preparing engineers to build and improve the future",

      description:
        "Students learn to analyze, design, manufacture, test, and improve mechanical systems through practical and project-based education.",

      areas: [
        "Design Projects",
        "Laboratory Practice",
        "Industrial Training",
        "Research & Innovation",
      ],
    },

    career: {
      title:
        "Career opportunities for graduates",

      description:
        "Graduates can work in manufacturing, energy, automotive, industrial systems, mechanical design, consulting, maintenance, and research.",

      areas: [
        "Mechanical Design",
        "Manufacturing",
        "Energy Engineering",
        "Automotive Engineering",
        "Maintenance Engineering",
        "Industrial Consultancy",
      ],
    },

    stats: {
      students: 510,
      faculty: 48,
      programs: 4,
      researchProjects: 14,
    },
  },


  // =========================================================
  // 5. INDUSTRIAL ENGINEERING
  // =========================================================
  {
    id: 9,
    slug: "industrial-engineering",
    name: "Department of Industrial Engineering",
    shortName: "Industrial Engineering",

    description:
      "Optimizing complex systems, supply chains, production processes, and operations for efficiency, productivity, and sustainability.",

    school: "School of Mechanical and Industrial Engineering",
    facultyName: "Faculty of Mechanical and Industrial Engineering",

    heroImage: industrialHero,

    icon: "fa-solid fa-industry",
    badge: "Efficiency",

    about: {
      title:
        "Engineering better systems, processes, and organizations",

      paragraphs: [
        "The Department of Industrial Engineering focuses on improving complex systems involving people, technology, materials, information, and organizations.",

        "Students develop knowledge in operations research, production systems, quality management, supply chains, optimization, systems engineering, and industrial management.",

        "The department contributes to productivity and competitiveness by developing data-driven, efficient, resilient, and sustainable systems for industry and society.",
      ],
    },

    mission:
      "To educate industrial engineers capable of analyzing, designing, optimizing, and managing complex systems while conducting research that improves productivity, quality, and sustainability.",

    vision:
      "To become a leading center of industrial engineering education, research, optimization, and systems innovation.",

    academicFocus: {
      eyebrow: "Academic Excellence",

      title:
        "Optimizing systems for greater performance",

      description:
        "Students learn to analyze complex systems and develop efficient solutions using engineering, mathematics, data, management, and optimization techniques.",

      areas: [
        {
          title: "Operations Research",
          description:
            "Applying mathematical modeling, optimization, simulation, and analytical methods to complex decision problems.",
        },
        {
          title: "Production Systems",
          description:
            "Designing and improving manufacturing, production, quality, and operational systems.",
        },
        {
          title: "Supply Chain",
          description:
            "Improving logistics, procurement, inventory, distribution, and supply chain performance.",
        },
      ],
    },

    research: {
      eyebrow: "Research & Innovation",

      title:
        "Developing smarter and more efficient systems",

      description:
        "Research addresses optimization, production systems, supply chains, quality, logistics, data analytics, and sustainable industrial operations.",

      areas: [
        {
          title: "Optimization & Analytics",
          description:
            "Research using optimization, simulation, statistics, and data analytics for improved decision-making.",
        },
        {
          title: "Supply Chain Systems",
          description:
            "Research in logistics, inventory, procurement, distribution, and resilient supply networks.",
        },
        {
          title: "Quality & Productivity",
          description:
            "Research focused on quality improvement, productivity, lean systems, and operational excellence.",
        },
      ],
    },

    engagement: {
      eyebrow: "Industry & Impact",

      title:
        "Improving productivity and competitiveness",

      paragraphs: [
        "The department collaborates with manufacturing companies, logistics organizations, service providers, government institutions, and other organizations seeking to improve operational performance.",

        "Students gain practical experience through industrial projects, internships, case studies, simulation, data analysis, and process improvement activities.",
      ],
    },

    programs: [
      "BSc in Industrial Engineering",
      "MSc in Industrial Engineering",
    ],

    studentExperience: {
      eyebrow: "Student Experience",

      title:
        "Preparing engineers to solve complex organizational problems",

      description:
        "Students develop analytical, systems thinking, decision-making, optimization, communication, and leadership capabilities.",

      areas: [
        "Systems Analysis",
        "Data & Optimization",
        "Industrial Projects",
        "Professional Development",
      ],
    },

    career: {
      title:
        "Career opportunities for graduates",

      description:
        "Graduates can work across manufacturing, logistics, supply chain, consulting, operations, quality management, analytics, and service industries.",

      areas: [
        "Operations Management",
        "Supply Chain",
        "Quality Engineering",
        "Business Analytics",
        "Process Improvement",
        "Industrial Consultancy",
      ],
    },

    stats: {
      students: 210,
      faculty: 22,
      programs: 3,
      researchProjects: 7,
    },
  },


  // =========================================================
  // 6. CHEMICAL ENGINEERING
  // =========================================================
  {
    id: 10,
    slug: "chemical-engineering",
    name: "Department of Chemical Engineering",
    shortName: "Chemical Engineering",

    description:
      "Pioneering sustainable processes, materials, and energy solutions through engineering grounded in molecular science.",

    school: "School of Chemical and Bioengineering",
    facultyName: "Faculty of Chemical and Bioengineering",

    heroImage: chemicalHero,

    icon: "fa-solid fa-flask",
    badge: "Research",

    about: {
      title:
        "Transforming science into sustainable industrial processes",

      paragraphs: [
        "The Department of Chemical Engineering applies principles of chemistry, physics, mathematics, and engineering to the design and operation of industrial processes.",

        "Students develop capabilities in process design, thermodynamics, reaction engineering, transport phenomena, process control, materials, and industrial safety.",

        "Research and innovation focus on sustainable processes, energy, materials, biotechnology, environmental technologies, and industrial development.",
      ],
    },

    mission:
      "To educate competent chemical engineers, conduct innovative research, and develop sustainable process technologies that contribute to industrial development and environmental protection.",

    vision:
      "To become a leading center of chemical engineering education, research, innovation, and sustainable process development.",

    academicFocus: {
      eyebrow: "Academic Excellence",

      title:
        "Engineering processes from molecules to industry",

      description:
        "The department combines chemical science with engineering principles to develop, analyze, and optimize industrial processes.",

      areas: [
        {
          title: "Process Engineering",
          description:
            "Developing expertise in process design, simulation, optimization, and industrial process operation.",
        },
        {
          title: "Energy & Materials",
          description:
            "Exploring energy conversion, advanced materials, and sustainable industrial technologies.",
        },
        {
          title: "Environmental Engineering",
          description:
            "Applying chemical engineering principles to pollution control, waste treatment, and environmental sustainability.",
        },
      ],
    },

    research: {
      eyebrow: "Research & Innovation",

      title:
        "Developing sustainable processes and materials",

      description:
        "Research focuses on sustainable processing, materials, energy, biotechnology, environmental technologies, and process optimization.",

      areas: [
        {
          title: "Sustainable Processes",
          description:
            "Developing efficient and environmentally responsible industrial processes.",
        },
        {
          title: "Advanced Materials",
          description:
            "Research into functional, sustainable, and high-performance materials for industrial applications.",
        },
        {
          title: "Energy & Environment",
          description:
            "Research addressing energy efficiency, clean technologies, waste management, and environmental protection.",
        },
      ],
    },

    engagement: {
      eyebrow: "Industry & Impact",

      title:
        "Supporting sustainable industrial development",

      paragraphs: [
        "The department engages with manufacturing industries, chemical processing companies, research organizations, government institutions, and environmental agencies.",

        "Students develop industrial awareness through laboratory work, process design projects, internships, research, and practical engineering activities.",
      ],
    },

    programs: [
      "BSc in Chemical Engineering",
      "MSc in Chemical Engineering",
    ],

    studentExperience: {
      eyebrow: "Student Experience",

      title:
        "Preparing engineers for the process industries",

      description:
        "Students gain theoretical and practical knowledge needed to design, operate, control, and improve chemical and industrial processes.",

      areas: [
        "Process Design",
        "Laboratory Practice",
        "Industrial Training",
        "Research & Innovation",
      ],
    },

    career: {
      title:
        "Career opportunities for graduates",

      description:
        "Graduates can pursue careers in chemical processing, manufacturing, energy, pharmaceuticals, food processing, environmental services, and research.",

      areas: [
        "Process Engineering",
        "Chemical Manufacturing",
        "Energy",
        "Food Processing",
        "Environmental Engineering",
        "Research & Development",
      ],
    },

    stats: {
      students: 320,
      faculty: 30,
      programs: 3,
      researchProjects: 11,
    },
  },


  // =========================================================
  // 7. CONSTRUCTION MANAGEMENT ENGINEERING
  // =========================================================
  {
    id: 11,
    slug: "construction-management-engineering",
    name: "Department of Construction Management Engineering",
    shortName: "COTM Engineering",

    description:
      "Integrating engineering, construction, project management, technology, and sustainability to deliver complex built environments.",

    school: "School of Construction Management and Engineering",
    facultyName: "Faculty of Civil and Environmental Engineering",

    heroImage: materialsHero,

    icon: "fa-solid fa-cubes",
    badge: "Innovation",

    about: {
      title:
        "Managing the delivery of complex construction projects",

      paragraphs: [
        "The Department of Construction Management Engineering integrates engineering principles with project management, construction technology, economics, planning, and organizational management.",

        "Students develop capabilities in construction planning, project scheduling, cost management, procurement, contracts, quality, safety, risk, and construction technologies.",

        "The department contributes to the construction sector by developing professionals capable of delivering projects efficiently, safely, sustainably, and to the required quality standards.",
      ],
    },

    mission:
      "To educate construction professionals with strong engineering, management, leadership, and technological capabilities while advancing research that improves construction performance.",

    vision:
      "To become a leading center for construction management education, research, innovation, and professional development.",

    academicFocus: {
      eyebrow: "Academic Excellence",

      title:
        "Engineering better construction project delivery",

      description:
        "Students combine engineering knowledge with management, planning, technology, economics, and project leadership.",

      areas: [
        {
          title: "Project Management",
          description:
            "Developing capabilities in planning, scheduling, cost management, risk, quality, and project control.",
        },
        {
          title: "Construction Technology",
          description:
            "Understanding modern construction methods, materials, equipment, and digital construction technologies.",
        },
        {
          title: "Leadership & Management",
          description:
            "Developing professional leadership, communication, procurement, contract, and organizational capabilities.",
        },
      ],
    },

    research: {
      eyebrow: "Research & Innovation",

      title:
        "Transforming construction through technology and better management",

      description:
        "Research focuses on construction productivity, project management, digital construction, sustainability, materials, risk, and project performance.",

      areas: [
        {
          title: "Construction Management",
          description:
            "Research in project planning, cost, scheduling, risk, quality, contracts, and project performance.",
        },
        {
          title: "Digital Construction",
          description:
            "Research into BIM, construction information systems, digital project management, and emerging technologies.",
        },
        {
          title: "Sustainable Construction",
          description:
            "Research focused on sustainable materials, resource efficiency, waste reduction, and environmentally responsible construction.",
        },
      ],
    },

    engagement: {
      eyebrow: "Industry & Impact",

      title:
        "Strengthening the construction industry",

      paragraphs: [
        "The department works closely with contractors, consultants, government agencies, developers, professional organizations, and other construction stakeholders.",

        "Students gain practical experience through site visits, internships, construction projects, case studies, and industry-oriented learning.",
      ],
    },

    programs: [
      "BSc in Construction Management Engineering",
      "MSc in Construction Management and Engineering",
    ],

    studentExperience: {
      eyebrow: "Student Experience",

      title:
        "Preparing professionals for the modern construction industry",

      description:
        "Students develop engineering, management, communication, leadership, project control, and problem-solving skills.",

      areas: [
        "Construction Projects",
        "Site Experience",
        "Project Management",
        "Industry Training",
      ],
    },

    career: {
      title:
        "Career opportunities for graduates",

      description:
        "Graduates can work with contractors, consultants, developers, government agencies, project management organizations, and construction technology companies.",

      areas: [
        "Construction Management",
        "Project Management",
        "Cost Management",
        "Contract Administration",
        "Construction Consultancy",
        "Project Planning",
      ],
    },

    stats: {
      students: 270,
      faculty: 28,
      programs: 3,
      researchProjects: 9,
    },
  },


  // =========================================================
  // 8. BIOMEDICAL ENGINEERING
  // =========================================================
  {
    id: 12,
    slug: "biomedical-engineering",
    name: "Department of Biomedical Engineering",
    shortName: "Biomedical Engineering",

    description:
      "Applying engineering principles to healthcare, medical devices, diagnostics, rehabilitation, and intelligent health technologies.",

    school: "School of Electrical and Computer Engineering",
    facultyName: "Faculty of Electrical and Computer Engineering",

    heroImage: biomedicalHero,

    icon: "fa-solid fa-heart-pulse",
    badge: "Medical",

    about: {
      title:
        "Engineering technologies for better healthcare",

      paragraphs: [
        "The Department of Biomedical Engineering applies engineering, computing, electronics, materials, and biological sciences to address challenges in healthcare.",

        "Students develop knowledge in biomedical instrumentation, medical imaging, biomechanics, rehabilitation technologies, signal processing, medical devices, and healthcare systems.",

        "The department promotes interdisciplinary research and innovation aimed at improving diagnosis, treatment, rehabilitation, healthcare delivery, and patient outcomes.",
      ],
    },

    mission:
      "To educate biomedical engineers and conduct interdisciplinary research that develops innovative technologies for healthcare and medical applications.",

    vision:
      "To become a leading center of biomedical engineering education, research, innovation, and healthcare technology development.",

    academicFocus: {
      eyebrow: "Academic Excellence",

      title:
        "Bridging engineering and healthcare",

      description:
        "Students combine engineering, computing, biology, electronics, and medical sciences to develop technologies that address healthcare challenges.",

      areas: [
        {
          title: "Biomedical Systems",
          description:
            "Developing knowledge in biomedical instrumentation, medical devices, sensors, and healthcare systems.",
        },
        {
          title: "Medical Technology",
          description:
            "Applying engineering principles to diagnostics, imaging, rehabilitation, and clinical technologies.",
        },
        {
          title: "Digital Health",
          description:
            "Exploring artificial intelligence, signal processing, data systems, and digital technologies for healthcare.",
        },
      ],
    },

    research: {
      eyebrow: "Research & Innovation",

      title:
        "Developing technologies for better healthcare",

      description:
        "Research addresses biomedical devices, medical imaging, healthcare technologies, signal processing, rehabilitation, and digital health.",

      areas: [
        {
          title: "Medical Devices",
          description:
            "Design and development of affordable and effective medical and assistive devices.",
        },
        {
          title: "Biomedical Signals",
          description:
            "Research in biomedical signal processing, physiological monitoring, and intelligent diagnostics.",
        },
        {
          title: "Digital Health",
          description:
            "Research applying computing, artificial intelligence, data analytics, and digital systems to healthcare.",
        },
      ],
    },

    engagement: {
      eyebrow: "Healthcare Impact",

      title:
        "Connecting engineering innovation with healthcare",

      paragraphs: [
        "The department promotes collaboration with hospitals, healthcare professionals, medical technology organizations, research institutions, and technology companies.",

        "Students participate in interdisciplinary projects that expose them to real healthcare problems and encourage the development of practical and affordable solutions.",
      ],
    },

    programs: [
      "BSc in Biomedical Engineering",
      "MSc in Biomedical Engineering",
    ],

    studentExperience: {
      eyebrow: "Student Experience",

      title:
        "Preparing engineers to transform healthcare",

      description:
        "Students develop interdisciplinary skills combining engineering, technology, biology, healthcare, design, and problem-solving.",

      areas: [
        "Biomedical Projects",
        "Laboratory Practice",
        "Healthcare Innovation",
        "Research Opportunities",
      ],
    },

    career: {
      title:
        "Career opportunities for graduates",

      description:
        "Graduates can pursue careers in medical technology, healthcare institutions, biomedical research, digital health, medical devices, and technology development.",

      areas: [
        "Biomedical Devices",
        "Clinical Engineering",
        "Digital Health",
        "Medical Technology",
        "Biomedical Research",
        "Healthcare Innovation",
      ],
    },

    stats: {
      students: 220,
      faculty: 25,
      programs: 3,
      researchProjects: 8,
    },
  },


  // =========================================================
  // 9. ARCHITECTURE
  // =========================================================
  {
    id: 13,
    slug: "architecture",
    name: "Department of Architecture",
    shortName: "Architecture",

    description:
      "Integrating design, engineering, culture, technology, and sustainability to create innovative and resilient built environments.",

    school: "School of Architecture",
    facultyName: "Faculty of Architecture",

    heroImage: architectureHero,

    icon: "fa-solid fa-building",
    badge: "Design",

    about: {
      title:
        "Designing sustainable and meaningful built environments",

      paragraphs: [
        "The Department of Architecture is dedicated to developing architects who combine creativity, technical knowledge, cultural understanding, environmental awareness, and responsible design practice.",

        "Students engage in architectural design, building technology, history, theory, urban design, environmental design, digital modeling, and professional practice.",

        "The department contributes to the development of sustainable, inclusive, culturally responsive, and resilient built environments through education, research, design, and community engagement.",
      ],
    },

    mission:
      "To provide innovative architectural education and research that develops creative, technically competent, socially responsible, and environmentally conscious professionals.",

    vision:
      "To become a leading center of architectural education, design research, innovation, and sustainable built-environment development.",

    academicFocus: {
      eyebrow: "Academic Excellence",

      title:
        "Designing spaces for people, culture, and the future",

      description:
        "Students combine creativity, technical knowledge, design thinking, environmental awareness, and digital tools to develop meaningful architectural solutions.",

      areas: [
        {
          title: "Architectural Design",
          description:
            "Developing creative and technically informed approaches to architectural design and spatial planning.",
        },
        {
          title: "Sustainable Design",
          description:
            "Integrating environmental performance, energy efficiency, climate responsiveness, and sustainable materials into design.",
        },
        {
          title: "Digital Architecture",
          description:
            "Using digital modeling, visualization, computational design, and emerging technologies in architectural practice.",
        },
      ],
    },

    research: {
      eyebrow: "Research & Innovation",

      title:
        "Exploring the future of the built environment",

      description:
        "Research addresses sustainable architecture, urban development, building technologies, cultural heritage, digital design, and resilient built environments.",

      areas: [
        {
          title: "Sustainable Architecture",
          description:
            "Research focused on environmentally responsible buildings, energy efficiency, materials, and climate-responsive design.",
        },
        {
          title: "Urban Design",
          description:
            "Research exploring urban growth, public spaces, mobility, housing, and resilient communities.",
        },
        {
          title: "Digital Design",
          description:
            "Research into computational design, digital fabrication, visualization, BIM, and emerging architectural technologies.",
        },
      ],
    },

    engagement: {
      eyebrow: "Community & Impact",

      title:
        "Designing environments that serve society",

      paragraphs: [
        "The department engages with communities, planning institutions, professional practices, government organizations, and development partners to address challenges in the built environment.",

        "Students participate in design studios, field studies, community projects, competitions, internships, and architectural research.",
      ],
    },

    programs: [
      "BSc in Architecture",
      "MSc in Architecture",
    ],

    studentExperience: {
      eyebrow: "Student Experience",

      title:
        "Developing creative and responsible designers",

      description:
        "Students develop design thinking, technical competence, creativity, communication, digital skills, and professional awareness through studio-based learning.",

      areas: [
        "Design Studios",
        "Digital Modeling",
        "Field Studies",
        "Design Competitions",
      ],
    },

    career: {
      title:
        "Career opportunities for graduates",

      description:
        "Graduates can pursue careers in architectural practice, urban design, construction, planning, design consultancy, research, and the creative industries.",

      areas: [
        "Architectural Practice",
        "Urban Design",
        "Building Design",
        "Construction",
        "Design Consultancy",
        "Architectural Research",
      ],
    },

    stats: {
      students: 150,
      faculty: 20,
      programs: 3,
      researchProjects: 6,
    },
  },
];


// =============================================================
// GET DEPARTMENT BY SLUG
// =============================================================

export const getDepartmentBySlug = (slug) => {
  if (!slug) return null;

  return departments.find(
    (department) =>
      department.slug.toLowerCase() === slug.toLowerCase()
  );
};