import { FaSearch } from 'react-icons/fa'

const Navbar = () => {
    return (
        <nav className="flex justify-between items-center py-6 px-6 md:px-20 bg-white">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-sm transform rotate-12 flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
                <span className="text-2xl font-bold tracking-tighter">JOURNIFY <br /><span className="text-[10px] tracking-[0.3em] font-light block -mt-2">TRAVEL</span></span>
            </div>
            <div className="hidden lg:flex items-center gap-8 font-medium text-slate-600">
                <a href="#" className="text-indigo-600">Home</a>
                <a href="#">About</a>
                <a href="#">Destination</a>
                <a href="#">Tour</a>
                <a href="#">Blog</a>
                <a href="#">Hotels</a>
                <a href="#">Pages</a>
                <a href="#">Contact</a>
                <button className="bg-indigo-600 text-white p-2 rounded-sm"><FaSearch size={20} /></button>
            </div>
        </nav>
    )
}

export default Navbar