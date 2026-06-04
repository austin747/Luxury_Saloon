import { Routes, Route } from "react-router-dom"

import {
  Footer,
  Navbar,
  Hero,
  ReviewSection,
  SalonSection,
  NewsLetter,
  Testimonials,
  SliderCard,
  LocationSection,
  Contact,
  Popup
} from "./components"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"


const Home = () => {
  return (
    <div>
      <Popup/>
      <Navbar />
      <Hero />
      <SalonSection />
      <SliderCard />
      <Testimonials />
      <ReviewSection />
      <LocationSection />
      <NewsLetter />
      <Contact />
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      {/* default homepage */}
      <Route path="/" element={<Home />} />

      {/* auth pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  )
}