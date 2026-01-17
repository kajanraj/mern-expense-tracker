import React, { useContext, useState } from 'react';
import AuthLayout from '../../components/layouts/AuthLayout';
import { Link, useNavigate } from "react-router-dom";
import Input from '../../components/layouts/Inputs/Input';
import { validateEmail } from "../../utils/helper";
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../context/userContext';
import { LuMail, LuLock } from 'react-icons/lu';



const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { updateUser } = useContext(UserContext);

  const navigate = useNavigate();

  //Handle Login Form Submit
  const handleLogin = async (e) =>{
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password){
      setError("Please enter the password");
      return;
    }

    setError("");
    setLoading(true);
    //debugger
    // login API call
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });
      const { token, user } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }


  return (
    <AuthLayout>
        <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center">
            <div className="mb-8">
              <h3 className="text-4xl font-bold text-gray-900 mb-2">Welcome Back</h3>
              <p className="text-gray-500 text-sm">
                Access your financial dashboard and manage your money efficiently
              </p>
            </div>

            <form onSubmit={handleLogin}>
              <div className="mb-5">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <LuMail className="absolute left-4 top-4 text-gray-400" size={20} />
                  <Input
                    value = {email}
                    onChange={({target}) => setEmail(target.value)}
                    label=""
                    placeholder=''
                    type='text' 
                    className="pl-12"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <LuLock className="absolute left-4 top-4 text-gray-400" size={20} />
                  <Input
                    value = {password}
                    onChange={({target}) => setPassword(target.value)}
                    label=""
                    placeholder=''
                    type='password'
                    className="pl-12"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                  <span className="text-red-600 font-semibold">⚠</span>
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

              <button 
                type="submit" 
                disabled={loading}
                className='w-full bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Logging in...
                  </>
                ) : (
                  'Login to Dashboard'
                )}
              </button>

              <p className='text-sm text-gray-600 mt-6 text-center'>
                Don't have an account?{" "}
                <Link className='font-semibold text-purple-600 hover:text-purple-700 underline' to='/signup'>
                  Create one here
                </Link>
              </p>

            </form>
        </div>
    </AuthLayout>
  );
};

export default Login;