// // src/data/administrationData.js
// //this is done by wondimu for each department administration page

import defaultProfileImg from "../assets/img/profile/kindu1.jpg";

export const administrationData = {
  // 1. ELECTRICAL & COMPUTER ENGINEERING
  "electrical-engineering": {
    departmentHead: {
      name: "Mr. Tsegaye Menber",
      title: "Head, Department of Electrical & Computer Engineering",
      qualification: "MSc. in Electrical and Computer Engineering",
      email: "ece.head@uog.edu.et",
      phone: "+251 58 111 2233",
      office: "Block 102, Office No. 12",
      officeHours: "Mon - Thu: 8:30 AM - 11:30 AM",
      image: defaultProfileImg,
      bio: "Leading the department towards excellence in education, innovative research, and industrial collaboration.",
      responsibilities: [
        "Overseeing academic programs and department curriculum quality.",
        "Managing department faculty, staff, and physical resources.",
        "Facilitating industry partnerships, internships, and research grants.",
        "Handling student grievances and academic appeals."
      ]
    },
    streamChairs: [
      {
        id: "computer",
        stream: "Computer Engineering Stream",
        chairName: "Mr. Andualem Fentahun",
        position: "Chair, Computer Engineering Stream",
        email: "computer.stream@uog.edu.et",
        office: "Block 102, Office No. 15",
        image: defaultProfileImg,
        role: "Coordinates curriculum design, course offerings, hardware/software labs, and senior project allocations for Computer Engineering."
      },
      {
        id: "power",
        stream: "Power  Engineering Stream",
        chairName: "Dr. Abebe Worku",
        position: "Chair, Power Stream",
        email: "power.stream@uog.edu.et",
        office: "Block 102, Office No. 18",
        image: defaultProfileImg,
        role: "Supervises high voltage, renewable energy, power systems analysis, and electrical machines coursework and projects."
      },
      {
        id: "communication",
        stream: "Communication Engineering Stream",
        chairName: "Mrs. Admasy yehule",
        position: "Chair, Communication Stream",
        email: "comm.stream@uog.edu.et",
        office: "Block 102, Office No. 17",
        image: defaultProfileImg,
        role: "Manages telecommunication, signal processing, wireless networks, and RF engineering academic tracks."
      },
      {
        id: "control",
        stream: "Control Engineering  Stream",
        chairName: "Mr. Habtamu Maru",
        position: "Chair, Control Engineering Stream",
        email: "control.stream@uog.edu.et",
        office: "Block 102, Office No. 16",
        image: defaultProfileImg,
        role: "Oversees research and course management in control systems, robotics, industrial automation, and instrumentation labs."
      }
    ],
    supportStaff: [
      {
        name: "Ms. Bethlehem Assefa",
        role: "Department Secretary",
        email: "ece.sec@uog.edu.et",
        office: "Block 102, Office No. 11"
      }
    ]
  },

  // 2. MECHANICAL ENGINEERING
  "mechanical-engineering": {
    departmentHead: {
      name: "Mr. Yehune ",
      title: "Head, Department of Mechanical Engineering",
      qualification: "MSc. in Mechanical Engineering",
      email: "mech.head@uog.edu.et",
      phone: "+251 58 111 2244",
      office: "Block 105, Office No. 01",
      officeHours: "Mon - Wed: 2:00 PM - 5:00 PM",
      image: defaultProfileImg,
      bio: "Dedicated to advancing mechanical manufacturing, thermal research, and mechanical design innovation in the region.",
      responsibilities: [
        "Managing department workshops, CAD/CAM labs, and manufacturing facilities.",
        "Directing curriculum enhancement for undergraduate and postgraduate mechanical programs.",
        "Fostering relationships with regional manufacturing industries and workshops."
      ]
    },
    streamChairs: [
      {
        id: "thermal",
        stream: "Thermal & Energy Engineering Stream",
        chairName: "Mr. Nakachew",
        position: "Chair, Thermal Stream",
        email: "thermal.stream@uog.edu.et",
        office: "Block 105, Office No. 05",
        image: defaultProfileImg,
        role: "Coordinates courses and research in thermodynamics, heat transfer, refrigeration, and renewable thermal energy systems."
      },
      {
        id: "design-manufacturing",
        stream: "Mechanical Design & Manufacturing Stream",
        chairName: "Mr. Belete",
        position: "Chair, Design & Manufacturing Stream",
        email: "design.stream@uog.edu.et",
        office: "Block 105, Office No. 06",
        image: defaultProfileImg,
        role: "Oversees machine design, computer-aided manufacturing (CAM), metallurgy, and workshop practice modules."
      },
      {
        id: "automotive",
        stream: "Automotive Engineering Stream",
        chairName: "Mr. Leul",
        position: "Chair, Automotive Stream",
        email: "auto.stream@uog.edu.et",
        office: "Block 105, Office No. 07",
        image: defaultProfileImg,
        role: "Manages automotive electronics, vehicle dynamics, internal combustion engines, and maintenance management courses."
      }
    ],
    supportStaff: [
      {
        name: "Mr. Kassahun Girma",
        role: "Chief Workshop Technician",
        email: "mech.tech@uog.edu.et",
        office: "Mechanical Workshop Block"
      }
    ]
  },

  // 3. INDUSTRIAL ENGINEERING
  "industrial-engineering": {
    departmentHead: {
      name: "Mr. Birhanu Aderajew",
      title: "Head, Department of Industrial Engineering",
      qualification: "MSc. in Industrial Systems & Logistics Engineering",
      email: "ie.head@uog.edu.et",
      phone: "+251 58 111 2255",
      office: "Block 108, Office No. 10",
      officeHours: "Tue - Fri: 9:00 AM - 12:00 PM",
      image: defaultProfileImg,
      bio: "Focusing on systems optimization, supply chain engineering, quality management, and industrial productivity growth.",
      responsibilities: [
        "Coordinating industrial internships, factory visits, and practical enterprise projects.",
        "Supervising quality systems development and human factors engineering research.",
        "Managing department academic quality and curriculum accreditation."
      ]
    },
    streamChairs: [
      {
        id: "manufacturing-systems",
        stream: "Manufacturing Systems Engineering Stream",
        chairName: "Mr. Mekuanent Ewnetu",
        position: "Chair, Manufacturing Systems Stream",
        email: "mfg.stream@uog.edu.et",
        office: "Block 108, Office No. 14",
        image: defaultProfileImg,
        role: "Oversees production planning, facility layout, automation systems, and operations research."
      },
      {
        id: "supply-chain",
        stream: "Supply Chain & Logistics Stream",
        chairName: "Ms. Hiwot Tesfaye",
        position: "Chair, Supply Chain Stream",
        email: "logistics.stream@uog.edu.et",
        office: "Block 108, Office No. 15",
        image: defaultProfileImg,
        role: "Directs curriculum in logistics management, inventory control, distribution systems, and procurement."
      },
      {
        id: "quality-ergonomics",
        stream: "Quality & Ergonomics Stream",
        chairName: "Mr. Gebyaw Tadele",
        position: "Chair, Ergonomics Stream",
        email: "quality.stream@uog.edu.et",
        office: "Block 108, Office No. 16",
        image: defaultProfileImg,
        role: "Coordinates human factors engineering, total quality management (TQM), and industrial safety courses."
      }
    ],
    supportStaff: []
  },

  // 4. CHEMICAL ENGINEERING
  "chemical-engineering": {
    departmentHead: {
      name: "Dr. Abrham Bayehu",
      title: "Head, Department of Chemical Engineering",
      qualification: "PhD in Process Engineering & Biotechnology",
      email: "che.head@uog.edu.et",
      phone: "+251 58 111 2266",
      office: "Block 110, Office No. 02",
      officeHours: "Mon - Thu: 10:00 AM - 12:00 PM",
      image: defaultProfileImg,
      bio: "Promoting green chemical processes, bioprocess engineering, and sustainable industrial chemical production.",
      responsibilities: [
        "Overseeing chemistry, process control, and unit operations laboratories.",
        "Supervising research on bio-energy, waste treatment, and food process technology.",
        "Managing safety protocols for laboratory chemical storage and testing."
      ]
    },
    streamChairs: [
      {
        id: "process-engineering",
        stream: "Process Engineering Stream",
        chairName: "Mr. Meketaye",
        position: "Chair, Process Engineering Stream",
        email: "process.stream@uog.edu.et",
        office: "Block 110, Office No. 08",
        image: defaultProfileImg,
        role: "Manages chemical reaction engineering, transport phenomena, equipment design, and separation processes."
      },
      {
        id: "environmental-chemical",
        stream: "Environmental & Biochemical Engineering Stream",
        chairName: "Mr. Tebeaye Lknawe",
        position: "Chair, Biochemical Stream",
        email: "biochem.stream@uog.edu.et",
        office: "Block 110, Office No. 09",
        image: defaultProfileImg,
        role: "Coordinates bioprocess technology, industrial waste management, pollution control, and renewable bio-products."
      }
    ],
    supportStaff: []
  },

  // 5. CONSTRUCTION TECHNOLOGY & MANAGEMENT (COTM)
  "construction-technology-and-management": {
    departmentHead: {
      name: "Mr. Samuel",
      title: "Head, Department of Construction Technology & Management",
      qualification: "MSc in Construction Management",
      email: "cotm.head@uog.edu.et",
      phone: "+251 58 111 2277",
      office: "Block 112, Office No. 05",
      officeHours: "Mon - Fri: 8:30 AM - 11:30 AM",
      image: defaultProfileImg,
      bio: "Committed to producing qualified construction project managers and site technology experts.",
      responsibilities: [
        "Managing building software labs, surveying instruments, and site testing labs.",
        "Organizing site visits, contractor internships, and construction field studies.",
        "Overseeing project management and construction economics research."
      ]
    },
    streamChairs: [
      {
        id: "construction-management",
        stream: "Construction Project Management Stream",
        chairName: "Mr. Taddese Fikre",
        position: "Chair, Construction Management Stream",
        email: "cotm.mgmt@uog.edu.et",
        office: "Block 112, Office No. 09",
        image: defaultProfileImg,
        role: "Coordinates project planning, estimation, cost management, contract administration, and site safety."
      },
      {
        id: "construction-technology",
        stream: "Building Technology & Materials Stream",
        chairName: "Ms. Rahel Yohannes",
        position: "Chair, Building Technology Stream",
        email: "cotm.tech@uog.edu.et",
        office: "Block 112, Office No. 10",
        image: defaultProfileImg,
        role: "Supervises building construction methods, concrete technology, BIM software, and material testing."
      }
    ],
    supportStaff: []
  },

  // 6. BIOMEDICAL ENGINEERING
  "biomedical-engineering": {
    departmentHead: {
      name: "Mr. Eyob",
      title: "Head, Department of Biomedical Engineering",
      qualification: "MSc. in Biomedical Instrumentation",
      email: "bme.head@uog.edu.et",
      phone: "+251 58 111 2288",
      office: "Block 114, Office No. 03",
      officeHours: "Tue - Thu: 2:00 PM - 4:30 PM",
      image: defaultProfileImg,
      bio: "Bridging engineering and clinical medicine to advance healthcare technology and hospital equipment management.",
      responsibilities: [
        "Facilitating clinical attachments with University of Gondar Specialized Hospital.",
        "Supervising medical device maintenance, signal processing, and biomechanics research.",
        "Managing specialized medical electronics and tissue engineering laboratories."
      ]
    },
    streamChairs: [
      {
        id: "bioinstrumentation",
        stream: "Bioinstrumentation & Bio-electronics Stream",
        chairName: "Mr. Yawekal",
        position: "Chair, Bioinstrumentation Stream",
        email: "bme.inst@uog.edu.et",
        office: "Block 114, Office No. 08",
        image: defaultProfileImg,
        role: "Oversees medical imaging systems, bio-sensors, patient monitoring systems, and healthcare equipment design."
      },
      {
        id: "biomechanics-tissue",
        stream: "Biomechanics & Rehabilitation Stream",
        chairName: "Ms. Mahlet Fentaw",
        position: "Chair, Biomechanics Stream",
        email: "bme.mech@uog.edu.et",
        office: "Block 114, Office No. 09",
        image: defaultProfileImg,
        role: "Coordinates prosthetics, biomaterials, rehabilitation technology, and bio-fluid dynamics modules."
      }
    ],
    supportStaff: []
  },

  // 7. HYDRAULICS & WATER RESOURCE ENGINEERING
  "hydraulic-engineering": {
    departmentHead: {
      name: "Dr. Getnet Assefa",
      title: "Head, Department of Hydraulics & Water Resource Engineering",
      qualification: "PhD in Water Resources & Hydraulic Engineering",
      email: "water.head@uog.edu.et",
      phone: "+251 58 111 2299",
      office: "Block 116, Office No. 04",
      officeHours: "Mon - Thu: 9:00 AM - 12:00 PM",
      image: defaultProfileImg,
      bio: "Leading research and education in water security, irrigation engineering, watershed management, and dam design.",
      responsibilities: [
        "Managing fluid mechanics, hydraulics, and GIS water modeling laboratories.",
        "Supervising regional water supply, hydrology, and dam engineering projects.",
        "Coordinating with regional and national water management bureaus."
      ]
    },
    streamChairs: [
      {
        id: "hydraulic-structures",
        stream: "Hydraulic Structures & Dam Engineering Stream",
        chairName: "Mr. Kebede Belay",
        position: "Chair, Hydraulic Structures Stream",
        email: "water.struct@uog.edu.et",
        office: "Block 116, Office No. 08",
        image: defaultProfileImg,
        role: "Oversees spillway design, dams, hydropower structures, and open channel hydraulics."
      },
      {
        id: "water-resources-irrigation",
        stream: "Water Resources & Irrigation Engineering Stream",
        chairName: "Dr. Mesfin Workineh",
        position: "Chair, Water Resources Stream",
        email: "water.res@uog.edu.et",
        office: "Block 116, Office No. 09",
        image: defaultProfileImg,
        role: "Coordinates hydrology, watershed management, irrigation systems design, and groundwater engineering."
      }
    ],
    supportStaff: []
  },

  // 8. CIVIL ENGINEERING
  "civil-engineering": {
    departmentHead: {
      name: "Mr. Getahun",
      title: "Head, Department of Civil Engineering",
      qualification: "MSc. in Structural Engineering",
      email: "civil.head@uog.edu.et",
      phone: "+251 58 111 3300",
      office: "Block 101, Office No. 01",
      officeHours: "Mon - Wed: 8:30 AM - 11:30 AM",
      image: defaultProfileImg,
      bio: "Promoting resilient infrastructure, sustainable construction materials, and structural engineering excellence.",
      responsibilities: [
        "Supervising geotechnical, structural, highway, and survey laboratories.",
        "Managing civil engineering curriculum and national quality standard alignments.",
        "Overseeing student internship programs with major infrastructure contractors."
      ]
    },
    streamChairs: [
      {
        id: "structural-engineering",
        stream: "Structural Engineering Stream",
        chairName: "Mr. Eyob Mekonnen",
        position: "Chair, Structural Engineering Stream",
        email: "civil.struct@uog.edu.et",
        office: "Block 101, Office No. 06",
        image: defaultProfileImg,
        role: "Coordinates reinforced concrete design, steel structures, earthquake engineering, and finite element modeling."
      },
      {
        id: "geotechnical-engineering",
        stream: "Geotechnical & Foundation Engineering Stream",
        chairName: "Dr. Senait Alebachew",
        position: "Chair, Geotechnical Stream",
        email: "civil.geotech@uog.edu.et",
        office: "Block 101, Office No. 07",
        image: defaultProfileImg,
        role: "Manages soil mechanics, foundation engineering, slope stability, and geotechnical testing labs."
      },
      {
        id: "highway-transportation",
        stream: "Highway & Transportation Engineering Stream",
        chairName: "Mr. Biniam Fikadu",
        position: "Chair, Transportation Stream",
        email: "civil.highway@uog.edu.et",
        office: "Block 101, Office No. 08",
        image: defaultProfileImg,
        role: "Oversees pavement design, traffic engineering, highway design, and transportation logistics."
      }
    ],
    supportStaff: []
  },

  // 9. ARCHITECTURE ENGINEERING
  "architecture": {
    departmentHead: {
      name: "Mrs. Raheal",
      title: "Head, Department of Architecture Engineering",
      qualification: "M.Arch in Sustainable Architectural Design",
      email: "arch.head@uog.edu.et",
      phone: "+251 58 111 3311",
      office: "Architecture Studio Block, Office No. 01",
      officeHours: "Mon - Thu: 1:30 PM - 4:30 PM",
      image: defaultProfileImg,
      bio: "Fostering sustainable architecture, urban design heritage, and innovative architectural studio practice.",
      responsibilities: [
        "Managing architectural design studios, model-making workshops, and CAD/3D rendering labs.",
        "Organizing annual architectural design exhibitions and portfolio juries.",
        "Facilitating urban heritage conservation research and sustainable design initiatives."
      ]
    },
    streamChairs: [
      {
        id: "architectural-design",
        stream: "Architectural Design & History Stream",
        chairName: "Ar. Bethlehem Girma",
        position: "Chair, Architectural Design Stream",
        email: "arch.design@uog.edu.et",
        office: "Studio Block, Office No. 04",
        image: defaultProfileImg,
        role: "Coordinates design studio sequences, architectural graphics, theory, and history of Ethiopian architecture."
      },
      {
        id: "urban-planning-landscape",
        stream: "Urban Design & Landscape Architecture Stream",
        chairName: "Ar. Samuel Yilma",
        position: "Chair, Urban Design Stream",
        email: "arch.urban@uog.edu.et",
        office: "Studio Block, Office No. 05",
        image: defaultProfileImg,
        role: "Oversees urban planning studios, GIS mapping, landscape design, and regional development projects."
      },
      {
        id: "building-technology-env",
        stream: "Building Technology & Environmental Control Stream",
        chairName: "Ar. Hanna Worku",
        position: "Chair, Environmental Control Stream",
        email: "arch.tech@uog.edu.et",
        office: "Studio Block, Office No. 06",
        image: defaultProfileImg,
        role: "Manages building acoustics, lighting, HVAC systems, eco-friendly materials, and working drawing courses."
      }
    ],
    supportStaff: []
  },
  //10 construction technology and management 
  "construction-management":{
    departmentHead: {
      name: "Mrs. Raheal",
      title: "Head, Department of Construction Technology and Management",
      qualification: "MSc. in Construction Technology and Management ",
      email: "arch.head@uog.edu.et",
      phone: "+251 58 111 3311",
      office: "IoT building  Block, Office No. 01",
      officeHours: "Mon - Thu: 1:30 PM - 4:30 PM",
      image: defaultProfileImg,
      bio: "Fostering sustainable architecture, urban design heritage, and innovative architectural studio practice.",
      responsibilities: [
        "Managing architectural design studios, model-making workshops, and CAD/3D rendering labs.",
        "Organizing annual architectural design exhibitions and portfolio juries.",
        "Facilitating urban heritage conservation research and sustainable design initiatives."
      ]
    },
    streamChairs: [
      {
        id: "architectural-design",
        stream: "Architectural Design & History Stream",
        chairName: "Ar. Bethlehem Girma",
        position: "Chair, Architectural Design Stream",
        email: "arch.design@uog.edu.et",
        office: "Studio Block, Office No. 04",
        image: defaultProfileImg,
        role: "Coordinates design studio sequences, architectural graphics, theory, and history of Ethiopian architecture."
      },
      {
        id: "urban-planning-landscape",
        stream: "Urban Design & Landscape Architecture Stream",
        chairName: "Ar. Samuel Yilma",
        position: "Chair, Urban Design Stream",
        email: "arch.urban@uog.edu.et",
        office: "Studio Block, Office No. 05",
        image: defaultProfileImg,
        role: "Oversees urban planning studios, GIS mapping, landscape design, and regional development projects."
      },
      {
        id: "building-technology-env",
        stream: "Building Technology & Environmental Control Stream",
        chairName: "Ar. Hanna Worku",
        position: "Chair, Environmental Control Stream",
        email: "arch.tech@uog.edu.et",
        office: "Studio Block, Office No. 06",
        image: defaultProfileImg,
        role: "Manages building acoustics, lighting, HVAC systems, eco-friendly materials, and working drawing courses."
      }
    ],
    supportStaff: []
 
  }
};

export const getAdministrationBySlug = (slug) => {
  return administrationData[slug] || administrationData["electrical-engineering"];
};