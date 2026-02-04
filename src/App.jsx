import About from "./components/About"
import Destinations from "./components/Destinations"
import Hero from "./components/Hero"
import TourTypes from "./components/TourTypes"
import Navbar from "./layouts/Navbar"
import Topbar from "./layouts/Topbar"

const App = () => {
  return (
    <div className="text-slate-800">
      <Topbar />
      <Navbar />
      <Hero />
      <TourTypes />
      <About/>
      <Destinations/>
    </div>
  )
}

export default App