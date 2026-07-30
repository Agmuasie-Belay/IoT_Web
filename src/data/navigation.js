import { children } from "react";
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
    path: "/news-and-events",
    children: [
      {
        title: "News",
        path: "/news"
      },
      {
        title: "Announcements",
        path: "/announcements"
      },
      {
        title: "Conferences",
        path: "/conferences"
      },
      {
        title: "Calendar",
        path: "/calendar"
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
          path:"/about/history-of-the-institute/past-directors"
         } ,
         {title:"Major Milestones",
         path:"/about/history-of-the-institute/milestones"}
        ]
      }
    ]
  } 

];
export default navigation;