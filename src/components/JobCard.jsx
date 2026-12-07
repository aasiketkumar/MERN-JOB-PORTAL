import React from "react"

const JobCard=({job})=>{
    return(
        <div className="bg-white p-6 rounded-xl shadow-md border hover:shadow-xl transition">
            <h2 className="text-xl font-bold">{job.position}</h2>
            <p className="text-gray-600 mt-2">{job.company}</p>
            <div className="flex gap-3 mt-4 text-sm">
                <span className="bg-blue-100 text-green-700 px-3 py-1 rounded">
                    {job.location}
                </span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded">
                    {job.type}
                </span>
            </div>
            <p className="font-semibold mt-4">Salary: {job.salary}</p>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg mt-4 hover:bg-blue-700">Apply now</button>


        </div>
    )
}











export default JobCard;