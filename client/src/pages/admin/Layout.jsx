import React from 'react'
import { assets } from '../../assets/assets'
import { Outlet, useNavigate } from 'react-router-dom'
import Sidebar from '../../components/admin/Sidebar'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {


  const {axios , setToken , navigate } = useAppContext()

  const logOut = () => {
    localStorage.removeItem('token')
    axios.defaults.headers.common['Authorization'] = null;
    setToken(null)
    navigate('/')
  }


  return (
    <>
      <div className='flex justify-between items-center py-2 px-4 h-[70px] sm:px-12 border-b border-gray-200'>
        <img src={assets.logo} onClick={() => navigate('/')} className='w-32 sm:w-40 cursor-pointer' alt="" />
        <button className='text-sm px-8 py-2 bg-primary text-white rounded-full cursor-pointer' onClick={logOut}>Logout</button>
      </div>
      <div className='flex has-[calc(100vh-70vh)]:'>
        <Sidebar />
        <Outlet />
      </div>
    </>
  )
}

export default Layout
