import { FaSearch } from "react-icons/fa"

const Hero = () => {
    return (
        <section className="relative h-150 flex flex-col items-center justify-center text-center px-4">
            {/* Background Image Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070"
                    alt="Mountains"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30"></div>
            </div>

            <div className="relative z-10 text-white">
                <h1 className="text-5xl md:text-7xl font-bold mb-4">Let's travel and explore</h1>
                <p className="text-xl mb-12">Discover amazing places at exclusive deals</p>

                {/* Search Bar */}
                <div className="bg-transparent md:bg-white rounded-lg md:rounded-full p-2 md:pl-10 shadow-2xl flex flex-col md:flex-row items-center gap-4 max-w-5xl mx-auto">
                    <div className="bg-white md:bg-transparent max-md:p-2 max-md:rounded-sm md:flex-1 text-left w-full border-r border-slate-200 pr-4">
                        <label className="block text-slate-900 font-bold text-sm">Keyword</label>
                        <input type="text" placeholder="Type your keyword here..." className="text-slate-500 outline-none w-full" />
                    </div>
                    <div className="bg-white md:bg-transparent max-md:p-2 max-md:rounded-sm md:flex-1 text-left w-full border-r border-slate-200 pr-4">
                        <label className="block text-slate-900 font-bold text-sm">Destination</label>
                        <select className="text-slate-500 outline-none w-full bg-transparent">
                            <option>Where to?</option>
                        </select>
                    </div>
                    <div className="bg-white md:bg-transparent max-md:p-2 max-md:rounded-sm md:flex-1 text-left w-full border-r border-slate-200 pr-4">
                        <label className="block text-slate-900 font-bold text-sm">Duration</label>
                        <select className="text-slate-500 outline-none w-full bg-transparent">
                            <option>Check in - Check out</option>
                        </select>
                    </div>
                    <button className="bg-indigo-600 hover:bg-indigo-700 transition px-6 py-3 md:py-6 rounded-2xl md:rounded-full text-white max-md:flex max-md:gap-2">
                        <FaSearch size={24} />
                        <span className="md:hidden font-semibold">Search</span>
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Hero