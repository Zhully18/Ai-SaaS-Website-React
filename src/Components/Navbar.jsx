import React from 'react'

const Navbar = () => {
  return (
    <div>
      <div className='flex justify-around items-center p-4'>
        <div className='text-2xl font-bold '>
          <h2>LOCCUS</h2>
        </div>
        <div className='hidden md:flex'>
          <ul className='flex gap-6'>
            <li className='text-lg font-semibold'>Home</li>
            <li className='text-lg font-semibold'>About</li>
            <li className='text-lg font-semibold'>Services</li>
            <li className='text-lg font-semibold'>Projects</li>
          </ul>
        </div>
        <div>
          <button className='mt-5 md:mt-0 py-3 px-8 bg-[#04289c] text-white font-semibold rounded-full hover:bg-gray-700 transition'>Contact Us</button>
        </div>
      </div>
    </div>
  )
}

export default Navbar