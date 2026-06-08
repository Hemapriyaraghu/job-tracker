import { useState } from "react"
import Navbar from "./components/Navbar"
import StatsCard from "./components/StatsCard"
import JobForm from "./components/JobForm"
import JobTable from "./components/JobTable"

function App(){
  const [jobs, setJobs] = useState(()=>{
    const saved=localStorage.getItem("jobs")
    return saved? JSON.parse(saved):[]
  })

  const addJob = (job) => {
    const newJobs = [...jobs, job]
    setJobs(newJobs)
    localStorage.setItem("jobs", JSON.stringify(newJobs))
  }
  const deleteJob=(index)=>{
   const newJobs=jobs.filter((_,i)=>i!==index)
   setJobs(newJobs)
   localStorage.setItem("jobs",JSON.stringify(newJobs))
  }

  return(
    <div className="min-h-screen bg-gray-950">
      <Navbar/>
      <StatsCard jobs={jobs}/>
      <JobForm onAdd={addJob}/>
      <JobTable jobs={jobs} onDelete={deleteJob}/>
    </div>
  )
}

export default App