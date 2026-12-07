import React from "react"

const Navbar=()=>{
    return(
        <nav className="flex justify-between items-center px-10 py-5 shadow">
            <h1 className="text-2xl font-bold text-blue-600">job finder</h1>
            <div className="flex gap-8">
                <a href="#">home</a>
                <a href="#">find jobs</a>
                <a href="#">companies</a>
            </div>
            <div  className="flex gap-4">
                <button >Login</button>
                <button className="bg-blue-600 text-white px-5 py-2 rounded">Register</button>
            </div>
        </nav>
    )
}



export default Navbar;