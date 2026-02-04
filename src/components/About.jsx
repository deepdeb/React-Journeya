import { FaLeaf, FaUsers, FaAward, FaGlobeAmericas } from "react-icons/fa"

const About = () => {
    return (
        <section className="py-20 px-4 bg-linear-to-b from-slate-50 to-white">
            <div className="max-w-6xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
                        Our Story & Mission
                    </h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        We're on a mission to make travel more meaningful, sustainable, 
                        and accessible for everyone
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 items-center">
                    {/* Image/Video Section */}
                    <div className="lg:w-1/2">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=2070"
                                alt="Group of travelers enjoying a mountain view"
                                className="w-full h-96 md:h-125 object-cover"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/60 to-transparent p-6">
                                <div className="flex items-center gap-4 text-white">
                                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                                        <FaUsers size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm opacity-90">Travelers Connected</p>
                                        <p className="text-2xl font-bold">50,000+</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="lg:w-1/2">
                        <div className="mb-8">
                            <h3 className="text-3xl font-bold text-slate-800 mb-6">
                                Creating unforgettable journeys since 2015
                            </h3>
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                Journify began with a simple idea: to connect people with authentic 
                                travel experiences that go beyond the typical tourist path. We believe 
                                that travel should transform both the traveler and the communities they visit.
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                                Our team of passionate explorers works directly with local guides and 
                                communities to craft unique itineraries that respect cultures and preserve 
                                natural environments.
                            </p>
                        </div>

                        {/* Stats/Features */}
                        <div className="grid grid-cols-2 gap-6 mb-10">
                            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
                                <div className="flex items-center gap-4">
                                    <div className="bg-indigo-100 p-3 rounded-lg">
                                        <FaLeaf className="text-indigo-600" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-lg">Eco-Friendly</h4>
                                        <p className="text-slate-600 text-sm">Carbon-neutral trips</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
                                <div className="flex items-center gap-4">
                                    <div className="bg-green-100 p-3 rounded-lg">
                                        <FaGlobeAmericas className="text-green-600" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-lg">60+ Countries</h4>
                                        <p className="text-slate-600 text-sm">Worldwide coverage</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
                                <div className="flex items-center gap-4">
                                    <div className="bg-amber-100 p-3 rounded-lg">
                                        <FaUsers className="text-amber-600" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-lg">Local Experts</h4>
                                        <p className="text-slate-600 text-sm">Native guides</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
                                <div className="flex items-center gap-4">
                                    <div className="bg-red-100 p-3 rounded-lg">
                                        <FaAward className="text-red-600" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-lg">Award Winning</h4>
                                        <p className="text-slate-600 text-sm">5-star reviews</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CTA Button */}
                        <button className="bg-indigo-600 hover:bg-indigo-700 transition text-white font-semibold py-3 px-8 rounded-full shadow-lg flex items-center gap-3">
                            Learn More About Us
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Testimonial Section */}
                <div className="mt-20 bg-linear-to-r from-indigo-50 to-slate-50 rounded-2xl p-8 md:p-12 shadow-lg">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="md:w-1/3">
                            <img
                                src="https://i.pravatar.cc/250"
                                alt="Happy traveler"
                                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-lg mx-auto"
                            />
                        </div>
                        <div className="md:w-2/3 text-center md:text-left">
                            <blockquote className="text-2xl md:text-3xl text-slate-800 font-medium mb-6">
                                "Journify helped us discover hidden gems we would never have found on our own. Truly transformative experiences!"
                            </blockquote>
                            <div>
                                <p className="font-bold text-slate-800 text-lg">Sarah Johnson</p>
                                <p className="text-slate-600">Adventure Traveler & Photographer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About