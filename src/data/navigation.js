const navigation = [

  {
    title: "Home",
    path: "/"
  },
  {
    title: "Admission & Aid",
    path:"/admission-aid",
    children: [
      {
        title: "Undergraduate Admission",
        path: "/admission-aid/undergraduate"
      },
      {
        title: "Postgraduate Admission",
        path: "/admission-aid/postgraduate"
      },
      {
        title: "Scholarship & Financial Aid",
        path: "/admission-aid/scholarship"
      },
      {
        title: "Tuition",
        path: "/admission-aid/tuition"
      }
    ]
  },
  {
    title: "Students & Academics",
    path:"/student-academics",
    children: [
      {
        title: "Academic Programs",
        path: "/student-academics/academic-programs"
      },
      {
        title: "Student Services",
        path: "/student-academics/student-service"
      },
      {
        title: "Academic Calendar",
        path: "/student-academics/academic-calendar"
      }, 
      {
        title: "Career Development",
        path: "/student-academics/career-development"
      },  
      {
        title: "Quality Assurance Office",
        path: "/student-academics/quality-assurance"
      },   
    ]
  },


  {
    title: "Faculty & Research",
    path:"faculty-research",
    children: [
      {
        title: "Faculty Directory",
        path: "/faculty-research/faculty"
      },
      {
        title: "Schools &Departments",
        path: "/faculty-research/school-departments"
      },
      {
        title: "Research Labs and Centers",
        path: "/faculty-research/researchlabs-centers"
      },
      {
        title: "Research Projects",
        path: "/faculty-research/projects"
      },
      {
        title: "Publications",
        path: "/faculty-research/publication-and-repository"
      }
    ]
  },


  {
    title: "News & Events",
    path: "/news-events",
    children: [
      {
        title: "Latest News",
        path: "/news-events/latest-news"
      },
      {
        title: "Announcements",
        path: "/news-events/announcements"
      },
      {
        title: "Conferences",
        path: "/news-events/conferences"
      },
      {
        title: "Workshops",
        path: "/news-events/workshops"
      },
      {
        title: "Events Calendar",
        path: "/news-events/events-calendar"
      },
      {
        title: "News Archive",
        path: "/news-events/news-archive"
      }
    ]
  },
    {
    title: "About",
    path:"/about",
    children: [
      {
        title: "Institute Overview",
        path: "/about/institute-overview"
      },
      {
        title: "Vision, Mission & Core Values",
        path: "/about/vision-mission"
      },
      {
        title: "Director's Profile",
        path: "/about/director-profile"
      },
      {
        title: "Director's Office",
        path: "/about/director-office"
      },
      {
        title: "Visit the Institute",
        path: "/about/visit-the-institute"
      },
      {
        title: "History of the Institute",
        path: "/about/history-of-the-institute",
      children:[
          {title:"Past Directors",
          path:"/about/history-of-the-institute/past-directors"}]
         
      
    
  } 

]}];
export default navigation;