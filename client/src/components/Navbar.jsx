import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

    const navigate = useNavigate()


  return (
    <div className='flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32 cursor-pointer'>
          <img onClick={()=>navigate('/')} className='w-32 sm:w-44' src={assets.logo} alt="" />
          <button className='flex items-center bg-primary text-white cursor-pointer py-2.5 px-10 gap-2 rounded-full'>Login
              <img onClick={()=>navigate('/admin')} src={assets.arrow} className='w-3' alt="arrow" />
          </button>
    </div>
  )
}

export default Navbar
