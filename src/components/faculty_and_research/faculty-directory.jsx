import { Link } from "react-router-dom";
import facultyData from "../../data/facultyData";

export default function FacultyDirectory() {
    return (
        <div className="w-full">

            <h2 className="text-2xl font-bold text-blue-900 mb-6">
                Faculty Directory
            </h2>


            <div className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
                gap-6
            ">

                {facultyData.map((faculty) => (

                    <div
                        key={faculty.id}
                        className="
                            bg-white
                            rounded-xl
                            p-6
                            text-center
                            shadow-md
                            hover:-translate-y-1
                            transition
                        "
                    >

                        <img
                            src={faculty.image}
                            alt={faculty.name}
                            className="
                                w-32
                                h-32
                                mx-auto
                                object-cover
                                rounded-full
                                mb-4
                            "
                        />


                        <Link
                            to={`/faculty-research/faculty/${faculty.id}`}
                            className="
                                text-lg
                                font-bold
                                text-blue-900
                                hover:text-blue-600
                            "
                        >
                            {faculty.name}
                        </Link>


                        <p className="text-gray-600 mt-2">
                            {faculty.position}
                        </p>


                        <p className="text-gray-500">
                            {faculty.department}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}