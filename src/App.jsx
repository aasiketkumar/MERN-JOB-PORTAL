import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import jobs from "./data/jobs.js"
import JobCard from  "./components/jobCard.jsx"

const App=()=>{
  return(
    <div>
      <Navbar></Navbar>
      <Hero></Hero>
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">Featured jobs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job)=>{
            return <JobCard job={job} key={job.id}></JobCard>

          })}
        </div>
      </section>

    </div>
  )
}



export default App;