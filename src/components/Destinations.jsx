import { FaStar, FaMapMarkerAlt, FaClock, FaDollarSign } from "react-icons/fa"

const destinations = [
    {
        id: 1,
        name: "Bali, Indonesia",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1938",
        rating: 4.9,
        reviews: 1243,
        duration: "7-10 days",
        price: 1299,
        category: "Tropical",
        description: "Island paradise with lush jungles and pristine beaches"
    },
    {
        id: 2,
        name: "Swiss Alps",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=2070",
        rating: 4.8,
        reviews: 892,
        duration: "5-7 days",
        price: 1899,
        category: "Mountain",
        description: "Majestic peaks and picturesque alpine villages"
    },
    {
        id: 3,
        name: "Santorini, Greece",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=1936",
        rating: 4.7,
        reviews: 1567,
        duration: "4-6 days",
        price: 1599,
        category: "Island",
        description: "White-washed buildings with stunning sunset views"
    },
    {
        id: 4,
        name: "Kyoto, Japan",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=2070",
        rating: 4.9,
        reviews: 1124,
        duration: "8-12 days",
        price: 2199,
        category: "Cultural",
        description: "Ancient temples and traditional Japanese gardens"
    },
    {
        id: 5,
        name: "Norwegian Fjords",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=2070",
        rating: 4.8,
        reviews: 654,
        duration: "10-14 days",
        price: 2499,
        category: "Adventure",
        description: "Dramatic landscapes and breathtaking natural wonders"
    },
    {
        id: 6,
        name: "Marrakech, Morocco",
        image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?q=80&w=1173&auto=format&fit=crop",
        rating: 4.6,
        reviews: 987,
        duration: "5-8 days",
        price: 1399,
        category: "Cultural",
        description: "Vibrant markets and rich architectural heritage"
    }
]

const categories = ["All", "Tropical", "Mountain", "Island", "Cultural", "Adventure", "Beach", "City"]

const Destinations = () => {
    return (
        <section className="py-20 px-4 bg-linear-to-b from-white to-slate-50">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
                        Explore Top Destinations
                    </h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
                        Discover hand-picked destinations that promise unforgettable adventures
                    </p>
                    
                    {/* Category Filters */}
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {categories.map((category, index) => (
                            <button
                                key={index}
                                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${index === 0 ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 shadow-sm'}`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Destinations Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {destinations.map((destination) => (
                        <div 
                            key={destination.id} 
                            className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                        >
                            {/* Image Container */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={destination.image}
                                    alt={destination.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 backdrop-blur-sm text-slate-800 font-semibold px-4 py-2 rounded-full text-sm">
                                        {destination.category}
                                    </span>
                                </div>
                                <div className="absolute top-4 right-4">
                                    <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition">
                                        <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </button>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/70 to-transparent p-4">
                                    <h3 className="text-2xl font-bold text-white">{destination.name}</h3>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <p className="text-slate-600 mb-6">{destination.description}</p>
                                
                                {/* Details */}
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-1">
                                        <FaStar className="text-amber-500" />
                                        <span className="font-bold text-slate-800 ml-1">{destination.rating}</span>
                                        <span className="text-slate-500 text-sm ml-1">({destination.reviews} reviews)</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-600">
                                        <FaClock />
                                        <span className="text-sm">{destination.duration}</span>
                                    </div>
                                </div>

                                {/* Price & Book */}
                                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <FaDollarSign className="text-green-600" />
                                            <span className="text-2xl font-bold text-slate-800">${destination.price}</span>
                                            <span className="text-slate-500">/person</span>
                                        </div>
                                    </div>
                                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-full transition flex items-center gap-2">
                                        <FaMapMarkerAlt />
                                        Explore Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Featured Destination */}
                <div className="bg-linear-to-r from-indigo-600 to-purple-600 rounded-3xl overflow-hidden shadow-2xl">
                    <div className="flex flex-col lg:flex-row">
                        {/* Text Content */}
                        <div className="lg:w-2/5 p-12 text-white flex flex-col justify-center">
                            <div className="mb-6">
                                <span className="bg-white/20 backdrop-blur-sm text-white font-semibold px-4 py-2 rounded-full text-sm inline-block">
                                    Featured Destination
                                </span>
                            </div>
                            <h3 className="text-3xl font-bold mb-4">New Zealand Adventure</h3>
                            <p className="text-indigo-100 mb-8 leading-relaxed">
                                Experience the ultimate adventure with our premium 14-day tour across 
                                both islands. From bungee jumping in Queenstown to hiking the Milford Track.
                            </p>
                            <div className="grid grid-cols-2 gap-6 mb-10">
                                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                                    <p className="text-sm opacity-90">Included Activities</p>
                                    <p className="text-xl font-bold">12+ Adventures</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                                    <p className="text-sm opacity-90">Best Time to Visit</p>
                                    <p className="text-xl font-bold">Nov - Apr</p>
                                </div>
                            </div>
                            <button className="bg-white text-indigo-600 hover:bg-slate-100 font-bold py-4 px-8 rounded-full transition inline-flex items-center justify-center gap-3 max-w-xs">
                                <FaMapMarkerAlt />
                                View Full Itinerary
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                        </div>

                        {/* Featured Image */}
                        <div className="lg:w-3/5">
                            <div className="relative h-96 lg:h-full">
                                <img
                                    src="https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&q=80&w=2071"
                                    alt="New Zealand mountains"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-linear-to-r from-indigo-600/20 to-purple-600/20"></div>
                                <div className="absolute bottom-8 left-8 right-8">
                                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-slate-600">Limited Time Offer</p>
                                                <p className="text-2xl font-bold text-slate-800">Save 20% on Early Bookings</p>
                                            </div>
                                            <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-full transition">
                                                Book Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* View All Button */}
                <div className="text-center mt-16">
                    <button className="bg-transparent hover:bg-indigo-50 text-indigo-600 font-bold py-4 px-12 rounded-full transition border-2 border-indigo-600 flex items-center gap-3 mx-auto">
                        View All Destinations
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Destinations