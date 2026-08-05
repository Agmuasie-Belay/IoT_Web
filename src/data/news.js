export const NEWS_CATEGORIES = [
  'All',
  'Academics',
  'Research',
  'Student Life',
  'Partnerships',
  'Awards',
]

export const news = [
  {
    id: 'ai-lab-launch',
    title: 'Institute launches new Artificial Intelligence Research Lab',
    category: 'Research',
    tag: 'Featured',
    date: '2026-07-18',
    author: 'Office of Communications',
    excerpt:
      'A newly equipped lab will support graduate research in machine learning, computer vision, and applied AI for local industry problems.',
    content:
      'The Institute of Technology opened its Artificial Intelligence Research Lab this month, housing GPU workstations and a dedicated data annotation room. The lab will host three graduate research groups working on machine learning, computer vision, and natural language processing, with a focus on applications relevant to agriculture, healthcare, and public services in the region. Faculty say the space will also support undergraduate capstone projects and short courses for local industry partners.',
  },
  {
    id: 'engineering-accreditation',
    title: 'Civil Engineering program receives national accreditation renewal',
    category: 'Academics',
    tag: null,
    date: '2026-07-10',
    author: 'Academic Affairs',
    excerpt:
      'The Department of Civil and Environmental Engineering renewed its five-year accreditation following a rigorous curriculum review.',
    content:
      'Following an extensive self-study and a two-day site visit, the Department of Civil and Environmental Engineering has had its undergraduate program accreditation renewed for another five years. Reviewers highlighted the department\'s updated laboratory facilities and its expanded emphasis on sustainable infrastructure design as particular strengths.',
  },
  {
    id: 'student-robotics-award',
    title: 'Student robotics team wins regional innovation award',
    category: 'Student Life',
    tag: null,
    date: '2026-06-29',
    author: 'Student Affairs',
    excerpt:
      'A team of five undergraduate students took first place at the East Africa University Robotics Challenge.',
    content:
      'The Institute\'s student robotics team placed first at the East Africa University Robotics Challenge, presenting an autonomous crop-monitoring rover built over the past academic year. The team will represent the Institute at the continental finals later this year, with support from the Dean\'s office covering travel costs.',
  },
  {
    id: 'industry-mou',
    title: 'Institute signs MoU with regional manufacturing association',
    category: 'Partnerships',
    tag: null,
    date: '2026-06-14',
    author: 'External Relations',
    excerpt:
      'The agreement creates internship placements and joint applied-research opportunities for students and staff.',
    content:
      'A new memorandum of understanding between the Institute and the regional manufacturing association will place up to forty students per year into internships, and fund two joint applied-research projects annually. The agreement was signed at a ceremony attended by department heads and industry representatives.',
  },
  {
    id: 'faculty-award',
    title: 'Faculty member honored with national young researcher award',
    category: 'Awards',
    tag: null,
    date: '2026-05-30',
    author: 'Office of Research',
    excerpt:
      'Dr. Selamawit Bekele was recognized for her work on low-cost water quality sensors.',
    content:
      'Dr. Selamawit Bekele of the Department of Electrical and Computer Engineering received the national young researcher award for her ongoing work developing affordable water quality sensors for rural communities. Her research has been piloted in three woredas over the past year.',
  },
  {
    id: 'new-curriculum',
    title: 'Revised computing curriculum takes effect this semester',
    category: 'Academics',
    tag: null,
    date: '2026-05-12',
    author: 'Academic Affairs',
    excerpt:
      'Updated course sequencing introduces earlier hands-on project work and a new data engineering track.',
    content:
      'Starting this semester, the computing curriculum introduces project-based coursework beginning in the second year, along with a new elective track in data engineering. The changes follow two years of consultation with industry advisory board members.',
  },
]

export function getNewsById(id) {
  return news.find((item) => item.id === id)
}

export function getArchiveGroups() {
  const groups = {}
  for (const item of news) {
    const date = new Date(item.date)
    const key = date.toLocaleString('en-US', { month: 'long', year: 'numeric' })
    if (!groups[key]) groups[key] = []
    groups[key].push(item)
  }
  return groups
}