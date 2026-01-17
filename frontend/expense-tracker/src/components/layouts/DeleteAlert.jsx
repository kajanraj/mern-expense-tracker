import React from 'react'
import { LuTrash2 } from 'react-icons/lu'

const DeleteAlert = ({content, onDelete}) => {
  return (
    <div className='text-center'>
      {/* Warning Icon */}
      <div className='w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center'>
        <span className='text-3xl'>⚠️</span>
      </div>
      
      <p className='text-gray-600 mb-6'>{content}</p>

      <div className='flex justify-center gap-3'>
        <button
          type='button'
          className='flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105'
          onClick={onDelete}
        >
          <LuTrash2 size={18} />
          Delete
        </button>
      </div>
    </div>
  )
}



export default DeleteAlert