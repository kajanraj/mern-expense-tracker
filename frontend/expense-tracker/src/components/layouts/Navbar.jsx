import React, { useState } from 'react'
import { HiOutlineMenu, HiOutlineX  } from 'react-icons/hi';
import SideMenu from './SideMenu';

const Navbar = ({ activeMenu }) => {
    const [openSideMenu, setOpenSideMenu] = useState(false);
  return (
    <div className='flex gap-5 bg-white/80 backdrop-blur-md border-b border-gray-200/50 py-4 px-7 sticky top-0 z-30 shadow-sm'>
        <button
            className='block lg:hidden text-gray-700 hover:text-purple-600 transition-all duration-200 hover:scale-110'
            onClick={() => {
                setOpenSideMenu(!openSideMenu);
            }}
        >
            {openSideMenu ? (
                <HiOutlineX className='text-2xl' />
            ) : (
                <HiOutlineMenu className='text-2xl' />
            )}
        </button>

        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-purple-300/30 hover:shadow-purple-400/40 transition-all duration-300 hover:scale-105'>
            💰
          </div>
          <h2 className='text-xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent'>Money Mate</h2>
        </div>

        {openSideMenu && (
            <div className='fixed top-[61px] -ml-4 bg-white/95 backdrop-blur-md shadow-2xl rounded-b-2xl border border-gray-100 animate-slide-in-left'>
                <SideMenu activeMenu={activeMenu} />
            </div>
        )}

    </div>
  )
}

export default Navbar