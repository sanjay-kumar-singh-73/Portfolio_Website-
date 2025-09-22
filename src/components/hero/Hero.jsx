import React from 'react'

// import social media icon

import { FaFacebookF } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";
import { ImLinkedin2 } from "react-icons/im";
import { FiGithub } from "react-icons/fi";

// import img 
import IMG from  "../../assets/img.png"

function Hero() {
  return (
    <>
      <div className='flex bg-black text-white justify-between'>
        <div className='mt-36 ml-50'>
            <h3 className='font-bold text-xl text-orange-500'>Hello,</h3>
            <h1 className='font-bold mt-2 text-3xl'>IT's Me Sanjay Singh Chauhan</h1>
            <h2 className='font-bold text-2xl mt-2 shadow  text-orange-500'>Frontend Developer</h2>
            <p className='w-200 mt-2'>Lorem ipsum dolor, sit  corrupti dolores quaerat ipsum ex porro aspernatur accusamus  dolores quaerat ipsum ex porro aspernatur ac quo reprehenderit, fuga debitis nobis!</p>
            <div className='flex mt-10 mb-3 items-center gap-5'>
                <li className='rounded-full flex items-center justify-center text-2xl text-white border border-white p-3 cursor-pointer  hover:bg-blue-500 transition-all duration-300 ease-in-out hover:border-black shadow-2xl
                 shadow-white
                 '><FaFacebookF /></li>
                <li className='rounded-full flex items-center justify-center text-2xl text-white border border-white p-3 cursor-pointer  hover:bg-blue-500 transition-all duration-300 ease-in-out hover:border-black shadow-2xl
                 shadow-white
                 '><BsInstagram /></li>
                <li className='rounded-full flex items-center justify-center text-2xl text-white border border-white p-3 cursor-pointer  hover:bg-blue-500 transition-all duration-300 ease-in-out hover:border-black shadow-2xl
                 shadow-white
                 '><ImLinkedin2 /></li>
                <li className='rounded-full flex items-center justify-center text-2xl text-white border border-white p-3 cursor-pointer  hover:bg-blue-500 transition-all duration-300 ease-in-out hover:border-black shadow-2xl
                 shadow-white
                 '><FiGithub /></li>
            </div>
        </div>
        <div className=' mb-10 relative'>
            <img className='mr-80 w-100 shadow-orange-500 shadow-2xl rounded-full' src={IMG} alt="" />
        </div>
      </div>
    </>
  )
}

export default Hero
