import React from 'react'
import CARD_2 from "../../assets/images/Card2.png";
import { LuTrendingUpDown } from "react-icons/lu";
import { formatCurrency } from '../../utils/currencyFormatter';

const AuthLayout = ({children}) => {
  return (
    <div className='flex min-h-screen'>
        {/* Left Side - Form Section */}
        <div className='w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12 bg-gradient-mesh relative overflow-hidden'>
            {/* Subtle decorative elements */}
            <div className='absolute top-0 right-0 w-64 h-64 bg-purple-200/20 rounded-full blur-3xl'></div>
            <div className='absolute bottom-0 left-0 w-48 h-48 bg-violet-200/20 rounded-full blur-3xl'></div>
            
            <div className='relative z-10'>
                <h2 className='text-lg font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-violet-600 animate-fade-in'>Money Mate</h2>
                <div className='animate-slide-in-up'>
                    {children}
                </div>
            </div>
        </div>

        {/* Right Side - Decorative Section */}
        <div className='hidden md:block w-[40vw] h-screen bg-linear-to-br from-violet-100 via-purple-50 to-fuchsia-100 bg-auth-bg-img bg-cover bg-no-repeat bg-center overflow-hidden p-8 relative'>
            {/* Animated decorative shapes */}
            <div className='w-48 h-56 rounded-[40px] border-[20px] border-fuchsia-500/60 absolute top-[30%] -right-10 z-0 animate-float'></div>
            <div className='w-48 h-48 rounded-[40px] bg-gradient-to-br from-violet-500 to-purple-600 absolute -bottom-7 -left-5 z-0 animate-float' style={{animationDelay: '1s'}}></div>
            <div className='w-32 h-32 rounded-full bg-gradient-to-br from-purple-400/30 to-fuchsia-400/30 absolute top-20 right-20 z-0 animate-pulse-soft'></div>

            {/* Stats Card with animation */}
            <div className='grid grid-cols-1 z-20 mt-8 ml-6 animate-slide-in-right'>
              <StatsInfoCard
                icon={<LuTrendingUpDown />}
                label="Track Your Income & Expenses"
                value="430,000"
                color="bg-gradient-to-r from-purple-500 to-violet-600"
              />
            </div>

            {/* Card Image with hover effect */}
            <img
              src={CARD_2}
              className='w-64 lg:w-[90%] absolute bottom-10 shadow-2xl shadow-purple-400/25 z-20 transition-transform duration-500 hover:scale-105 animate-slide-in-up'
              alt="Financial Card"
            />
            
            {/* Background pattern overlay */}
            <div className='absolute inset-0 bg-pattern-dots opacity-30 z-0'></div>
        </div>

    </div>
  );
};

export default AuthLayout;

const StatsInfoCard = ({icon, label, value, color}) => {
  return (
  <div className='flex gap-6 bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-lg shadow-purple-400/15 border border-white/50 z-10 hover:shadow-xl hover:scale-105 transition-all duration-300'>
    <div
      className={`w-14 h-14 flex items-center justify-center text-[26px] text-white ${color} rounded-xl drop-shadow-xl shadow-lg`}>
      {icon}
    </div>
    <div>
      <h6 className='text-xs text-gray-500 mb-1 font-medium'>{label}</h6>
      <span className='text-[22px] font-bold text-gray-800'>{formatCurrency(typeof value === 'string' ? parseInt(value.replace(/,/g, '')) : value)}</span>
    </div>
  </div>
  );
}