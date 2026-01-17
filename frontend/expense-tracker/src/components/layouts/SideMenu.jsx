import React, { useContext } from 'react'
import { SIDE_MENU_DATA } from '../../utils/data'; 
import { UserContext } from '../../context/userContext';
import { useNavigate } from 'react-router-dom'; 
//import useUserAuth from '../../hooks/useUserAuth';
import { useLocation } from 'react-router-dom';
import CharAvatar from '../layouts/Cards/CharAvatar';
import { LuLogOut } from 'react-icons/lu';


const SideMenu = ({ activeMenu }) => {
    const { user, clearUser } = useContext(UserContext);

    const navigate = useNavigate();
    const location = useLocation();

    const handleClick = (route) => {
       if (route === 'logout') {
            handleLogout();
            return;
       }

       navigate(route);
    };

    const handleLogout = () => {
        localStorage.clear();
        clearUser();
        navigate('/login');
    };



  return  <div className='w-64 h-[calc(100vh-61px)] bg-gradient-to-b from-white to-purple-50/30 border-r border-gray-200/50 p-6 sticky top-[61px] z-20 overflow-y-auto'>
    {/* User Profile Section */}
    <div className='flex flex-col items-center justify-center gap-3 mb-10 pb-8 border-b border-gray-200/50 animate-fade-in'>
        {user?.profileImageUrl ? (
            <img
                src={user?.profileImageUrl || ""}
                alt="Profile Image"
                className='w-20 h-20 bg-slate-400 rounded-full object-cover shadow-lg ring-4 ring-purple-100 hover:ring-purple-200 transition-all duration-300 hover:scale-105'
            />) :(
            <CharAvatar
                fullName={user?.fullName}
                width="w-20"
                height="h-20"
                style="text-xl"
            />
        )}

        <div className='text-center'>
          <h5 className='text-gray-900 font-bold text-lg leading-6'>
            {user?.fullName || "User"}
          </h5>
          <p className='text-gray-500 text-xs mt-1'>{user?.email || ""}</p>
        </div>
    </div>

    {/* Navigation Menu */}
    <div className='space-y-2 mb-8'>
      {SIDE_MENU_DATA.map((item, index) => (
          <button
              key={`menu_${index}`}
              className={`w-full flex items-center gap-3 text-sm font-semibold px-4 py-3 rounded-xl transition-all duration-300 ${
                  location.pathname === item.path
                  ? "text-white bg-gradient-to-r from-purple-500 to-violet-600 shadow-lg shadow-purple-300/30 scale-[1.02]"
                  : "text-gray-700 hover:bg-purple-50 hover:text-purple-600 hover:translate-x-1"
              }`}
              onClick={() => handleClick(item.path)}
              style={{ animationDelay: `${index * 50}ms` }}
              >
              <item.icon className="text-lg" />
              {item.label}
          </button>
      ))}
    </div>

    {/* Logout Button */}
    <button
      onClick={handleLogout}
      className='w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-xl transition-all duration-300 border border-red-200 hover:border-red-300 hover:shadow-md hover:shadow-red-100'
    >
      <LuLogOut size={18} />
      Logout
    </button>

  </div>;
};

export default SideMenu;