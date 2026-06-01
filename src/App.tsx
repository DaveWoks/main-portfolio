import { Route, Routes } from "react-router-dom"

import { Navbar } from "@/components/navigation/navbar"
import { About } from "@/pages/about"
import { Contact } from "@/pages/contact"
import { Home } from "@/pages/home"
import { Work } from "@/pages/work"

export default function App() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-black text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </>
  )
}
