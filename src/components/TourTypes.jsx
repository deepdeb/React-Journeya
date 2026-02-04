import { BiBriefcase, BiBuilding } from "react-icons/bi";
import { FaLandmark, FaMountain } from "react-icons/fa";
import { FaTent } from "react-icons/fa6";
import { GiPalmTree } from "react-icons/gi";

const tourTypes = [
    { name: "Wildlife Tour", count: 4, price: 440, icon: <BiBriefcase size={32} /> },
    { name: "Adventure Tour", count: 5, price: 880, icon: <FaMountain size={32} /> },
    { name: "City Tour", count: 10, price: 599, icon: <BiBuilding size={32} /> },
    { name: "Museum Tour", count: 6, price: 800, icon: <FaLandmark size={32} /> },
    { name: "Beach Tour", count: 9, price: 455, icon: <GiPalmTree size={32} /> },
    { name: "Trekking Tour", count: 3, price: 1099, icon: <FaTent size={32} /> },
];

const TourTypes = () => {
    return (
        <section className="py-20 px-6 md:px-20 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                    <h2 className="text-4xl font-bold mb-4">Choose Tour Type</h2>
                    <p className="text-slate-500 max-w-lg">
                        Discover the journey that moves you. Explore our diverse range of travel experiences.
                    </p>
                </div>
                <button className="mt-6 md:mt-0 bg-indigo-600 text-white px-8 py-3 rounded-2xl font-semibold hover:bg-indigo-700 transition">
                    View all
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {tourTypes.map((tour, index) => (
                    <div key={index} className="group cursor-pointer">
                        <div className="bg-indigo-50 text-indigo-600 aspect-square rounded-2xl flex items-center justify-center mb-4 transition group-hover:bg-indigo-600 group-hover:text-white">
                            {tour.icon}
                        </div>
                        <h3 className="font-bold text-lg">{tour.name}</h3>
                        <p className="text-slate-400 text-sm">{tour.count} Tours From ${tour.price}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default TourTypes