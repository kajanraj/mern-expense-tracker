import React from 'react'

const Modal = ({ children, isOpen, onClose, title}) => {

    if(!isOpen) return null


  return <div
    className='fixed inset-0 z-50 flex justify-center items-center w-full h-full overflow-y-auto overflow-x-hidden bg-black/40 backdrop-blur-sm animate-fade-in'
    onClick={(e) => e.target === e.currentTarget && onClose()}
  >
    <div className='relative p-4 w-full max-w-2xl max-h-full animate-scale-in'>
    {/* Modal content */}
      <div className='relative bg-white rounded-2xl shadow-2xl shadow-purple-500/10 border border-gray-100'>
      {/* Modal header */}
        <div className='flex items-center justify-between p-5 md:p-6 border-b border-gray-100 bg-gradient-to-r from-purple-50/50 to-transparent rounded-t-2xl'>
          <h3 className='text-xl font-bold text-gray-900'>
            {title}
          </h3>

          <button
            type='button'
            className='text-gray-400 bg-gray-100 hover:bg-red-100 hover:text-red-600 rounded-xl text-sm w-10 h-10 inline-flex justify-center items-center transition-all duration-300 cursor-pointer'
            onClick={onClose}
          >

            <svg
              className='w-4 h-4'
              aria-hidden='true'
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 14 14'
            >
              <path
                stroke='currentColor'
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth="2"
                d='M1 1l12 12M13 1L1 13'
              />
            </svg>

          </button>
        </div>

        {/* Modal body */}
        <div className='p-5 md:p-6 space-y-4'>
          {children}
        </div>
      </div>
    </div>

  </div>
}

export default Modal