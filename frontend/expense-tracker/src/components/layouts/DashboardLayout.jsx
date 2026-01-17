import React, { useContext } from 'react'
import Navbar from './Navbar';
import SideMenu from './SideMenu';
import { UserContext } from '../../context/userContext';

const DashboardLayout = ({ activeMenu, children }) => {
    const {user} = useContext(UserContext)
  return (
    <div className='min-h-screen bg-gradient-mesh relative overflow-hidden'>
        {/* Decorative Background Elements */}
        <div className='decorative-circle decorative-circle-1'></div>
        <div className='decorative-circle decorative-circle-2'></div>
        <div className='decorative-circle decorative-circle-3'></div>
        
        {/* Main Content */}
        <div className='relative z-10'>
            <Navbar activeMenu={activeMenu} />

            {user && (
                <div className='flex'>
                    <div className='max-[1080px]:hidden'>
                        <SideMenu activeMenu={activeMenu} />
                    </div>

                    <div className='grow mx-5 animate-fade-in'>{children}</div>
                </div>
            )}
        </div>
    </div>
  )
}

export default DashboardLayout