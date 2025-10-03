import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Card from './Components/Card'
import Services from './Components/Services'
import Pricing from './Components/Pricing'
import Feedback from './Components/Feedback'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className='bg-gradient-to-r from-gray-900 to-black text-white'>
      <Navbar />
      <Hero />
      <Card />
      <Services />
      <Pricing />
      <Feedback />
      <Footer />
    </div>

  )
}

export default App