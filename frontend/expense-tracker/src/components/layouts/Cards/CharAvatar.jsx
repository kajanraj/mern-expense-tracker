import React from 'react'
import { getInitials } from '../../../utils/helper';


const CharAvatar = ({ fullName, width, height, style }) => {
  return <div className={`${width || 'w-12'} ${height || 'h-12'} ${style || ''} rounded-full flex items-center justify-center text-white font-bold bg-linear-to-br from-purple-500 to-violet-600 shadow-lg shadow-purple-300/30 ring-4 ring-purple-100 hover:ring-purple-200 transition-all duration-300 hover:scale-105`}>
    {getInitials(fullName || "")}
</div>
};

export default CharAvatar;