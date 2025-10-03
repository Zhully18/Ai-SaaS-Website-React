import React from 'react'
import hero_img from '../assets/bg.png'


const Hero = () => {
  return (
    <div>
      {/* Hero top section */}
      <div className='grid h-screen w-full place-items-center'>
        <div className='text-center'>
          <h1 className='text-5xl font-bold text-white mt-16'>Your <span className='text-blue-800'>AI Voice Assistant</span>  for <br /> Everyday Productivity</h1>
          <p className='text-white mt-3 text-lg'>Talk, ask, and get things done faster and smarter. From reminders to real-time information,<br /> let your AI assistant handle the details so you can focus on what matters.</p>
          <button className='mt-4 px-10 py-4 bg-[#04289c] text-white font-semibold rounded-full hover:bg-sky-500'>Get Started Free</button>
          <img src={hero_img} alt="" className='w-[1100px] h-[700px] rounded-2xl object-contain '/>
        </div>
      </div>
    </div>
  )
}

export default Hero