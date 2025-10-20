import React from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const Navbar = () => {
  const { navigate, token } = useAppContext()

  return (
    <div className='flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32'>
      <img 
        onClick={() => navigate('/')} 
        className='w-32 sm:w-44 cursor-pointer' 
        src={assets.logo} 
        alt="logo" 
      />
      <button onClick={()=>navigate('/admin')}
        className='flex items-center bg-primary text-white py-2.5 px-10 gap-2 rounded-full cursor-pointer'
      >
        {token ? 'Dashboard' : 'Login'}
        <img src={assets.arrow} className='w-3' alt="arrow" />
      </button>
    </div>
  )
}

export default Navbar
