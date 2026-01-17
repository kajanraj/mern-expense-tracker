import React, { useState } from 'react';
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const Input = ({value, onChange, label, placeholder, type}) => {
    const [showPassword, setPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

  const toggleShowPassword = () =>{
    setPassword(!showPassword);
  };
  return (
    <div>
      <label className='text-[13px] text-slate-800 font-medium'>{label}</label>

      <div className={`input-box ${isFocused ? 'ring-2 ring-purple-200 border-purple-300' : ''}`}>
        <input
          type={type == 'password' ? showPassword ? 'text' : 'password' : type}
          placeholder={placeholder}
          className='w-full bg-transparent outline-none text-gray-800'
          value={value}
          onChange={(e) => onChange(e)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />

        {type === "password" && (
          <>
            {showPassword ? (
              <FaRegEye
                size={22}
                className="text-purple-500 cursor-pointer hover:text-purple-600 transition-colors"
                onClick={() => toggleShowPassword()}
              />
            ) : (
              <FaRegEyeSlash
                size={22}
                className="text-slate-400 cursor-pointer hover:text-purple-500 transition-colors"
                onClick={() => toggleShowPassword()}
              />

            )}
          </>
        )}


      </div>
    </div>
  )
}

export default Input