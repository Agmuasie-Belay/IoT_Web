import { useParams } from "react-router-dom";
import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Building2,
  GraduationCap,
  ExternalLink
} from "lucide-react";

import facultyData from "../../../data/facultyData";


export default function FacultyProfile() {


  const { id } = useParams();


  const faculty = facultyData.find(
    item => item.id === Number(id)
  );


  const [activeTab,setActiveTab] =
  useState("Biography");



  if(!faculty){

    return(
      <h2 className="p-10 text-2xl">
        Faculty not found
      </h2>
    )

  }



  const tabs=[
    "Biography",
    "Research",
    "Teaching",
    "Publications",
    "Projects",
    "Awards"
  ];



return (

<div className="min-h-screen bg-gray-50">



{/* HEADER */}

<header className="
bg-blue-700
h-24
flex
items-center
justify-between
px-12
text-white
shadow
">


<div>

<span className="
text-yellow-300
font-bold
tracking-wide
">
UNIVERSITY OF GONDAR
</span>


<span className="
mx-3
">
|
</span>


<span className="
text-3xl
font-bold
">
Profiles
</span>


</div>



<button className="
bg-yellow-400
text-gray-900
px-8
py-3
rounded-full
font-semibold
">

↪ Sign Out

</button>


</header>






<main className="
max-w-7xl
mx-auto
px-8
py-6
">





{/* PROFILE HEADER */}


<section className="
bg-white
rounded-lg
p-6
shadow-sm
">


<div className="
flex
flex-col
md:flex-row
justify-between
gap-8
">


<div className="
flex
gap-7
">


<img

src={faculty.image}

alt={faculty.name}

className="
w-60
h-60
object-cover
border
shadow
"

/>



<div className="space-y-3">


<h1 className="
text-3xl
font-bold
text-gray-900
">

{faculty.name}

</h1>



<h3 className="
text-green-700
font-semibold
">

Instructor & Researcher

</h3>




<p className="
flex gap-3
text-gray-600
">

<Building2 size={20}/>

{faculty.department}

</p>



<p className="
flex gap-3
text-gray-600
">

<GraduationCap size={20}/>

University of Gondar

</p>



<p className="
flex gap-3
text-gray-600
">

<Mail size={20}/>

{faculty.email}

</p>



<p className="
flex gap-3
text-gray-600
">

<Phone size={20}/>

{faculty.phone}

</p>



<p className="
flex gap-3
text-gray-600
">

<MapPin size={20}/>

{faculty.office}

</p>


</div>


</div>






<button className="
bg-emerald-600
text-white
px-6
py-3
rounded-xl
h-fit
font-semibold
">

✎ Edit Profile

</button>



</div>


</section>









{/* TABS */}


<div className="
mt-6
bg-white
border-b
flex
justify-between
">


{
tabs.map(tab=>(


<button

key={tab}

onClick={()=>setActiveTab(tab)}

className={`
px-8
py-4
font-medium
${
activeTab===tab
?
"text-blue-700 border-b-2 border-blue-700"
:
"text-gray-500"
}
`}

>

{tab}

</button>


))
}


</div>









{/* CONTENT */}


<div className="
grid
lg:grid-cols-3
gap-8
mt-0
">






{/* LEFT */}


<div className="
lg:col-span-2
bg-white
p-8
">


<h2 className="
text-xl
font-bold
mb-5
">

{activeTab}

</h2>



{
activeTab==="Biography" &&

<p className="
text-gray-700
leading-8
">

{faculty.biography}

</p>

}



{
activeTab==="Research" &&

<p className="
text-gray-700
leading-8
">

{faculty.researchInterests}

</p>

}



{
activeTab==="Teaching" &&

<ul className="
list-disc
ml-6
space-y-2
">

{
faculty.coursesTaught?.map(
(course,i)=>
<li key={i}>
{course}
</li>
)
}

</ul>

}



{
activeTab==="Publications" &&

<ul className="
list-disc
ml-6
space-y-2
">

{
faculty.publications?.map(
(pub,i)=>
<li key={i}>
{pub}
</li>
)
}

</ul>

}




</div>









{/* RIGHT */}


<aside className="
bg-white
p-8
h-fit
">


<h2 className="
text-xl
font-bold
">

Academic Profiles

</h2>


<p className="
text-gray-500
mt-2
mb-6
">

Connect across scholarly platforms

</p>



<Profile

name="ORCID"

url={faculty.orcid}

/>



<Profile

name="LinkedIn"

url={faculty.linkedin}

/>



<Profile

name="Google Scholar"

url={faculty.googleScholar}

/>



</aside>






</div>



</main>


</div>

)

}





function Profile({name,url}){


return(

<div className="
flex
gap-3
items-center
mb-5
text-gray-700
">


<ExternalLink size={18}/>


<a
href={url}
className="
hover:text-blue-600
"
>

{name}

</a>


</div>

)

}