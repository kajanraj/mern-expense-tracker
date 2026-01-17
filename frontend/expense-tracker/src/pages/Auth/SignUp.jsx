import React, { useContext, useState } from 'react'
import AuthLayout from '../../components/layouts/AuthLayout';
import { Link, useNavigate } from "react-router-dom";
import Input from '../../components/layouts/Inputs/Input';
import { validateEmail } from "../../utils/helper";
import ProfilePhotoSelector from '../../components/layouts/Inputs/ProfilePhotoSelector';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../context/userContext';
import uploadImage from '../../utils/uploadImage';
import { LuUser, LuMail, LuLock } from 'react-icons/lu';

const SignUp = () => {
  const [profilepic, setProfilePic] = useState(null);
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { updateUser } = useContext(UserContext);    
  const navigate = useNavigate();

  



  //Handle Sign Up Form Submit
  const handleSignUp = async (e) => {
    e.preventDefault();

    let profileImageUrl = "";

    if(!fullname){
      setError("Please enter your name");
      return;
    }

    if(!validateEmail(email)){
      setError("Please enter a valid email address.");
      return;
    }

    if(!password){
      setError("Please enter the password.");
      return;
    }

    setError("");
    setLoading(true);

    //Sign in API call
    try {

      //upload image if present
      if (profilepic){
        const imgUploadRes = await uploadImage(profilepic);
        profileImageUrl = imgUploadRes.imageUrl || "";


      }
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullname,
        email,
        password,
        profileImageUrl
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
        setError("Something went wrong. please try again.");
      }
    } finally {
      setLoading(false);
    }

  };


  return (
    <AuthLayout>
      <div className='lg:w-full [100%] h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center'>
        <div className="mb-8">
          <h3 className='text-4xl font-bold text-gray-900 mb-2'>Create Your Account</h3>
          <p className='text-gray-500 text-sm'>Join us today and start managing your finances smartly</p>
        </div>

        <form onSubmit={handleSignUp}>

          <div className="mb-6">
            <ProfilePhotoSelector image={profilepic} setImage={setProfilePic} />
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-5'>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <div className="relative">
                <LuUser className="absolute left-4 top-4 text-gray-400" size={20} />
                <Input
                  value={fullname}
                  onChange={({target}) => setFullname(target.value)}
                  label=""
                  placeholder="Your full name"
                  type="text"
                  className="pl-12"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <LuMail className="absolute left-4 top-4 text-gray-400" size={20} />
                <Input
                  value = {email}
                  onChange={({target}) => setEmail(target.value)}
                  label=""
                  placeholder='your@email.com'
                  type='text'
                  className="pl-12"
                />
              </div>
            </div>

            <div className='col-span-1 md:col-span-2'>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <LuLock className="absolute left-4 top-4 text-gray-400" size={20} />
                <Input
                  value = {password}
                  onChange={({target}) => setPassword(target.value)}
                  label=""
                  placeholder='At least 8 characters'
                  type='password'
                  className="pl-12"
                />
              </div>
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
            className='w-full bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Creating account...
              </>
            ) : (
              'Create Account'
            )}
          </button>

          <p className='text-sm text-gray-600 mt-6 text-center'>
            Already have an account?{" "}
            <Link className='font-semibold text-purple-600 hover:text-purple-700 underline' to='/login'>
              Login here
            </Link>
          </p>
        </form>

      </div>
    </AuthLayout>
  )
}

export default SignUp