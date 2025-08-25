import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import CourseGrid from './components/CourseGrid.jsx'
import Footer from './components/Footer.jsx'
import Chatbot from './components/Chatbot.jsx'
//import Chatbot from "./Chatbot";

export default function App(){
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Explore Popular Programs</h2>
          <CourseGrid />
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}

