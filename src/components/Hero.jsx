import React from "react"

const Hero=()=>{
    return(
        <section className="bg-blue-50 py-24 text-center">
            <h1 className="text-5xl font-bold text-gray-800">find your dream job </h1>
            <p className="text-gray-500 mt-4">Discover thousand of job opportunities</p>
            <div className="flex justify-center mt-8">
                <input type="text" placeholder="Enter job title" className="border p-4 w-72 rounded-1" ></input>
                <input type="text" placeholder="Enter location" className="border w-64 p-4" ></input>
                <button className="bg-blue-600 text-white px-8 rounded-r">Search</button>
            </div>
        </section>
    )
}


export default Hero;