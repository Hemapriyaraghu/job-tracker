import { useState } from "react"

function JobForm({ onAdd }) {
  const [company, setCompany] = useState("")
  const [role, setRole] = useState("")
  const [date, setDate] = useState("")
  const [status, setStatus] = useState("Applied")

  const handleAdd = () => {
    if (!company || !role || !date) return
    onAdd({ company, role, date, status })
    setCompany("")
    setRole("")
    setDate("")
    setStatus("Applied")
  }

  return (
    <div className="mx-6 bg-gray-800 rounded-xl border border-gray-700 mb-4 p-6">
      <h2 className="text-white text-lg font-semibold p-4 text-center">Add New Job</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input type="text" placeholder="Company Name" value={company} onChange={(e) => setCompany(e.target.value)} className="bg-gray-700 text-white rounded-lg p-3 border border-gray-600 focus:outline-none focus:border-indigo-500" />
        <input type="text" placeholder="Job Role" value={role} onChange={(e) => setRole(e.target.value)} className="bg-gray-700 text-white rounded-lg p-3 border border-gray-600 focus:outline-none focus:border-indigo-500" />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-gray-700 text-white rounded-lg p-3 border border-gray-600 focus:outline-none focus:border-indigo-500" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="bg-gray-700 text-white rounded-lg p-3 border border-gray-600 focus:outline-none focus:border-indigo-500">
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>
      <div className="flex justify-center mt-4">
        <button onClick={handleAdd} className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-10 font-semibold py-3 transition-colors duration-200">
          Add Job
        </button>
      </div>
    </div>
  )
}

export default JobForm