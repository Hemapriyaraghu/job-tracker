function StatsCard({jobs}){
    return(
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">

           {/* card 1 */}
            <div className="bg-gray-800 rounded-xl p-5 border border-indigo-500 shadow-lg shadow-indigo-500/20">
              <h3 className="text-indigo-400 text-xs font-medium">Total</h3>
              <p className="text-4xl font-bold text-white mt-2">{jobs.length}</p>
            </div>

             {/* card 2 */} 
             <div className="bg-gray-800 rounded-xl p-5 border border-yellow-500 shadow-lg shadow-yellow-500/20">
              <h3 className="text-yellow-400 text-sm font-medium">Interviews</h3>
              <p className="text-4xl font-bold text-white mt-2">{jobs.filter(j => j.status==="Interview").length}</p>
            </div>

              {/* card 3 */}
            <div className="bg-gray-800 rounded-xl p-5 border border-green-500 shadow-lg shadow-green-500/20">
              <h3 className="text-green-400 text-sm font-medium">Offers</h3>
              <p className="text-4xl font-bold text-white mt-2">{jobs.filter(j => j.status==="Offers").length}</p>
            </div>

             {/* card 4 */}  
            <div className="bg-gray-800 rounded-xl p-5 border border-red-500 shadow-lg shadow-red-500/20">
              <h3 className="text-red-400 text-sm font-medium">Rejected</h3>
              <p className="text-4xl font-bold text-white mt-2">{jobs.filter(j => j.status==="Rejected").length}</p>
            </div>
            
        </div>

    )
}
export default StatsCard