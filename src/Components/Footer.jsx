import React from 'react'
import facebook from '../assets/facebook_icon.png'
import twitter from '../assets/twitter_icon.png'
import linkedin from '../assets/linkedin_icon.png'

const Footer = () => {
  return (
    <div className='flex flex-col items-center gap-5 px-[8vw] py-20 mt-8'>
      <div className='w-full grid grid-cols-1 md:grid-cols-3 gap-20'>
        {/* Left content */}
        <div className='flex flex-col items-start gap-5'>
          <h2 className='text-2xl font-semibold'>LOCCUS</h2>
          <p>Talk, ask, and get things done faster and smarter. From reminders to real-time information,<br /> let your AI assistant handle the details so you can focus on what matters.</p>
          <div className='flex gap-4 mt-5'>
            <img className='w-10 cursor-pointer' src={facebook} alt="" />
            <img className='w-10 cursor-pointer' src={twitter} alt="" />
            <img className='w-10 cursor-pointer' src={linkedin} alt="" />
          </div>
        </div>
        {/* center content */}
        <div className='flex flex-col items-start gap-5'>
          <h2 className='text-2xl font-semibold'>COMPANY</h2>
          <ul className='space-y-3'>
            <li className='cursor-pointer'>Home</li>
            <li className='cursor-pointer'>About Us</li>
            <li className='cursor-pointer'>Services</li>
            <li className='cursor-pointer'>Privacy policy</li>
          </ul>
        </div>
        {/* right content */}
        <div className='flex flex-col items-start gap-5'>
          <h2 className='text-2xl font-semibold'>GET IN TOUCH</h2>
          <ul className='space-y-3'>
            <li>Phone: (123) 456-7890</li>
            <li>Email: support@loccus-solutions.com</li>
            <li>Address: 123 Business St, Suite 100, City, State</li>
          </ul>
        </div>
      </div>
      <hr className='w-full h-[2px] my-5 bg-gray-500 border-none'/>
      <p className='text-center'>Copyright 2025 @Company. All rights reserved.</p>
    </div>
  )
}

export default Footer