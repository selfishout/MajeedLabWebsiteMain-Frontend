import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import About from './pages/About/About'
import Home from './pages/Home/Home'
import Publications from './pages/Publications/Publications'
import NewsEvents from './pages/NewsEvents/NewsEvents'
import Students from './pages/Students'
import ProspectiveStudents from './pages/ProspectiveStudents/ProspectiveStudents'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/footer/Footer'
import Layout from './components/Preloader/Layout'
import Seo from './components/Seo/Seo'
import React from 'react'

function AppContent() {
  return (
    <Layout>
      <Seo />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/news-events" element={<NewsEvents />} />
        <Route path="/students" element={<Students />} />
        <Route path="/prospective-students" element={<ProspectiveStudents />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </Layout>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
