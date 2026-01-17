import React from 'react'
import { formatCurrency } from '../../../utils/currencyFormatter';

const InfoCard = ({ icon, label, value, color }) => {
  return (
    <div className='group flex gap-6 bg-white p-6 rounded-2xl shadow-md shadow-gray-200/50 border-l-4 border-purple-500 hover:shadow-xl hover:shadow-purple-200/50 transition-all duration-300 transform hover:-translate-y-1 hover:border-purple-600 stat-card'>
        <div className={`w-14 h-14 flex items-center justify-center text-[26px] text-white ${color} rounded-xl drop-shadow-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
            {icon}
        </div>
        <div className='flex-1'>
            <h6 className='text-sm text-gray-500 mb-1 font-medium'>{label}</h6>
            <span className='text-[22px] font-bold text-gray-900'>{formatCurrency(value)}</span>
        </div>

    </div>);
};

export default InfoCard