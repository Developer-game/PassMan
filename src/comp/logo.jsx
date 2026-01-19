import React from 'react'
import './logo.css'
const logo = () => {
  const text = "PassMan";
  return (
    <div className='logo1 flex items-center gap-0 '>
      {/* logo */}
      <div className="flex items-center justify-center">
        <div className="relative animate-float scale-75 sm:scale-90 md:scale-100">

          {/* Key Head */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full border-[3px] md:border-4 border-indigo-800 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-indigo-800"></div>
          </div>

          {/* Key Stem */}
          <div className="absolute top-1/2 left-full w-16 sm:w-20 md:w-24 h-2 md:h-3 bg-indigo-800 rounded-r-full shadow-md shadow-indigo-500/30 -translate-y-1/2"></div>

          {/* Key Teeth */}
          <div className="absolute top-[60%] left-full flex gap-1 sm:gap-2 -translate-y-1/2 ml-12 sm:ml-14 sm:top-[59%] md:ml-16">
            <div className="w-1.5 sm:w-1.5 h-4 sm:h-5  md:h-6  bg-indigo-800 rounded-sm"></div>
            <div className="w-1.5  sm:w-1.5 h-3 sm:h-2 md:h-3 bg-indigo-800 rounded-sm mt-1 sm:mt-2"></div>
          </div>


          {/* Glow */}
          <div className="absolute inset-0 rounded-full bg-indigo-700/30 blur-2xl"></div>
        </div>
      </div>

      {/* <img src="keylogo1.png" alt="logo" className='h-16 w-24 invert  ' /> */}
      {/* <h1 className='font-extrabold text-3xl my-5 mx-28' >PassMan</h1> */}
      <h1 className=" name my-5 sm:mx-24 md:mx-28 text-4xl font-extrabold tracking-wide text-indigo-700  animate-glow  md:text-3xl flex flex-row">
        {text.split("").map((char, index) => (
          <span
            key={index}
            className="inline-block opacity-0 animate-textReveal"
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            {char}
          </span>
        ))}
      </h1>
    </div>
  )
}

export default logo
