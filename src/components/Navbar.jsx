function Navbar(){
    return(
        <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 flex justify-between items-center shadow-lg">
            <h1 className="text-white text-xl font-medium">Job Application Tracker</h1>
            <span className="text-indigo-200 text-sm hidden md:block">Track your dream job</span>
        </nav>
    )
}
export default Navbar