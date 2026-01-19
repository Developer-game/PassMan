import React from 'react'
import Logo from './logo.jsx'
import './header.css'
const header = () => {
  const alertt = () => {
    alert('Functionality not avaiable rn !')
  }
  return (
    <div>
      <div className="flex flex-col md:flex-row   md:justify-between items-center   ">
        <div className="flex text-white text-center mt-2 ">
          <Logo />
        </div>
        <ul className='header flex lg:gap-8 z-10 font-extrabold font-mono text-white lg:text-2xl md:text-lg md:gap-4 md:mx-3 sm:gap-6 sm:text-2xl text-2xl gap-3 mx-0 justify-center mr-10 my-5 '>
          <li onClick={alertt} className='hover:text-indigo-600 cursor-pointer '>Home</li>
          <li onClick={alertt} className='hover:text-indigo-600 cursor-pointer '>Blog</li>
          <li onClick={alertt} className='hover:text-indigo-600 cursor-pointer flex-row '>About</li>
          <li onClick={alertt} className='hover:text-indigo-600 cursor-pointer flex-row '>Contact</li>
        </ul>
      </div>
    </div>
  )
}

export default header
