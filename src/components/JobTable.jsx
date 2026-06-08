function JobTable({jobs,onDelete}){
    return(
        <div className="mx-6 mt-2 bg-gray-800 rounded-xl border border-gray-700 p-6 overflow-x-auto">
        <h2 className="text-white text-lg font-semibold mb-4 ">My Applications</h2>
       <table className="w-full min-w-[600px]">
            <thead>
                <tr className="text-gray-400 text-sm border-b border-gray-700">
                    <th className="text-left py-3 w-1/6">Company</th>
                    <th className="text-left py-3 w-1/6">Role</th>
                    <th className="text-left py-3 w-1/6">Date Applied</th>
                    <th className="text-left py-3 w-1/6">Status</th>
                    <th className="text-left py-3 w-1/6">Follow up</th>
                    <th className="text-left py-3 w-1/6">Action</th>
                </tr>
            </thead>
            <tbody>
  {jobs.map((job, index) => (
    <tr key={index} className="border-b border-gray-700 hover:bg-gray-700">
      <td className="py-3 pr-4 text-white">{job.company}</td>
      <td className="py-3 pr-4 text-white">{job.role}</td>
      <td className="py-3 pr-4 text-white">{job.date}</td>
      <td className="py-3">
        <span className="bg-indigo-900 text-indigo-300 px-3 py-1 rounded-full text-sm">
          {job.status}
        </span>
      </td>
      <td className="py-3 text-gray-400">
       <td className="py-3 pr-4">
  {(() => {
    const days = Math.floor((new Date() - new Date(job.date)) / (1000 * 60 * 60 * 24))
    if (days >= 14) return <span className="bg-red-900 text-red-300 px-2 py-1 rounded-full text-xs">🔴 Urgent!</span>
    if (days >= 7) return <span className="bg-yellow-900 text-yellow-300 px-2 py-1 rounded-full text-xs">⏰ Follow up!</span>
    return <span className="text-green-400 text-xs">✅ On track</span>
  })()}
</td>
      </td>
      <td className="py-3">
        <button  onClick={() => onDelete(index)} className="bg-red-900 text-red-300 px-3 py-1 rounded-lg text-sm">
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>
        </table>
        </div>
    )
}
export default JobTable
