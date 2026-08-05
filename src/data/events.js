export const events = [
  {
    id: 'iot-annual-conference',
    type: 'conference',
    title: 'Annual Conference on Applied Engineering in Africa',
    date: '2026-08-14',
    endDate: '2026-08-16',
    location: 'Main Auditorium, Institute of Technology',
    description:
      'A three-day conference bringing together researchers and industry practitioners to present work in civil, electrical, mechanical, and computing engineering.',
  },
  {
    id: 'renewable-energy-symposium',
    type: 'conference',
    title: 'Renewable Energy Systems Symposium',
    date: '2026-09-02',
    endDate: '2026-09-03',
    location: 'Engineering Complex, Hall B',
    description:
      'Regional symposium on solar, hydro, and micro-grid technologies for rural electrification, with keynote speakers from partner universities.',
  },
  {
    id: 'grad-research-day',
    type: 'conference',
    title: 'Graduate Research Day',
    date: '2026-10-05',
    endDate: '2026-10-05',
    location: 'Institute Library, Conference Room',
    description:
      'Graduate students present thesis and dissertation research to faculty, peers, and invited external reviewers.',
  },
  {
    id: 'python-for-engineers',
    type: 'workshop',
    title: 'Python for Engineers: Data Analysis Workshop',
    date: '2026-08-08',
    endDate: '2026-08-08',
    location: 'Computing Lab 1',
    description:
      'Hands-on half-day workshop covering NumPy, pandas, and basic plotting for engineering datasets. Open to all undergraduate students.',
  },
  {
    id: 'grant-writing-workshop',
    type: 'workshop',
    title: 'Grant Writing Workshop for Early-Career Researchers',
    date: '2026-08-21',
    endDate: '2026-08-21',
    location: 'Faculty Lounge',
    description:
      'A practical session on structuring competitive research grant proposals, led by the Office of Research.',
  },
  {
    id: 'career-workshop',
    title: 'Resume and Interview Skills Workshop',
    type: 'workshop',
    date: '2026-09-11',
    endDate: '2026-09-11',
    location: 'Student Center, Room 3',
    description:
      'Career services workshop covering resume writing, interview preparation, and networking with industry visitors.',
  },
]

export function getEventById(id) {
  return events.find((event) => event.id === id)
}

export function getEventsByType(type) {
  return events.filter((event) => event.type === type)
}