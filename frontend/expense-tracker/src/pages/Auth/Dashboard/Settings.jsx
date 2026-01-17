import React, { useContext, useEffect, useState } from 'react'
import DashboardLayout from '../../../components/layouts/DashboardLayout';
import { useUserAuth } from '../../../hooks/useUserAuth';
import { UserContext } from '../../../context/userContext';
import axiosInstance from '../../../utils/axiosInstance';
import { API_PATHS } from '../../../utils/apiPaths';
import toast from 'react-hot-toast';
import { LuUser, LuMail, LuPhone, LuMapPin, LuCamera, LuCheck, LuX } from 'react-icons/lu';
import uploadImage from '../../../utils/uploadImage';

const Settings = () => {
  useUserAuth();
  
  // Get global user context to update sidebar
  const { user: globalUser, updateUser } = useContext(UserContext);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
  });
  const [profileImage, setProfileImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  // Fetch current user data
  const fetchUserData = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(API_PATHS.AUTH.GET_USER_INFO);
      
      if (response.data) {
        setUser(response.data);
        setFormData({
          name: response.data.fullName || '',
          email: response.data.email || '',
          phone: response.data.phone || '',
          location: response.data.location || '',
        });
        if (response.data.profileImageUrl) {
          setPreviewImage(response.data.profileImageUrl);
        }
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  // Handle profile image selection
  const handleImageSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Preview the image
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewImage(e.target?.result);
    };
    reader.readAsDataURL(file);

    setProfileImage(file);
  };

  // Handle profile image upload
  const handleImageUpload = async () => {
    if (!profileImage) {
      toast.error('Please select an image');
      return;
    }

    // Prevent multiple clicks
    if (uploading) {
      return;
    }

    try {
      setUploading(true);
      
      // Step 1: Upload image file
      const uploadResponse = await uploadImage(profileImage);
      if (!uploadResponse || !uploadResponse.imageUrl) {
        throw new Error('Invalid upload response: no imageUrl received');
      }
      const imageUrl = uploadResponse.imageUrl;
      console.log('Image uploaded successfully:', imageUrl);

      // Step 2: Update profile with new image URL
      const response = await axiosInstance.put(
        API_PATHS.AUTH.UPDATE_PROFILE,
        { profileImageUrl: imageUrl }
      );

      console.log('Profile update response:', response.data);

      if (response.data && response.data.user) {
        setUser(response.data.user);
        setPreviewImage(imageUrl);
        setProfileImage(null);
        
        // Update global context to sync sidebar profile image
        updateUser(response.data.user);
        
        toast.success('Profile image updated successfully!');
      } else {
        throw new Error('No user data in response');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      console.error('Error details:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Failed to update profile image');
    } finally {
      setUploading(false);
    }
  };

  // Handle cancel image upload
  const handleCancelImageUpload = () => {
    setProfileImage(null);
    setPreviewImage(user?.profileImageUrl || null);
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle save profile changes
  const handleSaveProfile = async () => {
    if (!formData.name.trim()) {
      toast.error('Full name is required');
      return;
    }

    // Prevent multiple clicks
    if (loading) {
      return;
    }

    try {
      setLoading(true);
      console.log('Saving profile with fullName:', formData.name);

      const response = await axiosInstance.put(
        API_PATHS.AUTH.UPDATE_PROFILE,
        { fullName: formData.name }
      );

      console.log('Profile update response:', response.data);

      if (response.data && response.data.user) {
        setUser(response.data.user);
        setFormData({
          name: response.data.user.fullName || '',
          email: response.data.user.email || '',
          phone: response.data.user.phone || '',
          location: response.data.user.location || '',
        });
        setEditing(false);
        
        // Update global context to sync sidebar user name
        updateUser(response.data.user);
        
        toast.success('Profile updated successfully!');
      } else {
        throw new Error('No user data in response');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      console.error('Error details:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !user) {
    return (
      <DashboardLayout activeMenu="Settings">
        <div className='py-8 px-2 flex items-center justify-center min-h-screen'>
          <div className='text-center'>
            <div className='w-12 h-12 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin mx-auto mb-4'></div>
            <p className='text-gray-600'>Loading profile...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeMenu="Settings">
      <div className='py-8 px-2'>
        {/* Header */}
        <div className='mb-10'>
          <h1 className='text-5xl font-bold text-gray-900 mb-1'>Settings</h1>
          <p className='text-gray-500'>Manage your profile and preferences</p>
        </div>

        {/* Main Content */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {/* Profile Image Section */}
          <div className='lg:col-span-1'>
            <div className='card rounded-2xl p-8 text-center bg-white shadow-lg'>
              <h3 className='text-lg font-semibold mb-6 text-gray-900'>Profile Picture</h3>
              
              {/* Current Profile Image */}
              <div className='mb-6'>
                <div className='w-32 h-32 mx-auto mb-4'>
                  <img
                    src={previewImage || 'https://via.placeholder.com/128?text=No+Image'}
                    alt='Profile'
                    className='w-full h-full rounded-full object-cover border-4 border-purple-200 shadow-lg'
                  />
                </div>
              </div>

              {/* Upload Section */}
              <div className='mb-6'>
                <label className='block'>
                  <input
                    type='file'
                    accept='image/*'
                    onChange={handleImageSelect}
                    className='hidden'
                    disabled={uploading}
                  />
                  <span className='flex items-center justify-center gap-2 px-4 py-3 bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 disabled:opacity-50 font-semibold'>
                    <LuCamera size={18} />
                    {profileImage ? 'Change Image' : 'Upload Image'}
                  </span>
                </label>
              </div>

              {/* Action Buttons */}
              {profileImage && (
                <div className='flex gap-3'>
                  <button
                    onClick={handleImageUpload}
                    disabled={uploading}
                    className='flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed'
                  >
                    <LuCheck size={16} />
                    {uploading ? 'Uploading...' : 'Save'}
                  </button>
                  <button
                    onClick={handleCancelImageUpload}
                    disabled={uploading}
                    className='flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed'
                  >
                    <LuX size={16} />
                    Cancel
                  </button>
                </div>
              )}

              <p className='text-xs text-gray-500 mt-4'>
                Supported formats: JPG, PNG, GIF (Max 5MB)
              </p>
            </div>
          </div>

          {/* Profile Information Section */}
          <div className='lg:col-span-2'>
            <div className='card rounded-2xl p-8 bg-white shadow-lg'>
              <div className='flex items-center justify-between mb-8'>
                <h3 className='text-lg font-semibold text-gray-900'>Profile Information</h3>
                {!editing && (
                  <button
                    onClick={() => setEditing(true)}
                    className='px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-600 rounded-lg font-semibold transition-all'
                  >
                    Edit
                  </button>
                )}
              </div>

              {/* Profile Fields */}
              <div className='space-y-6'>
                {/* Full Name */}
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    <LuUser className='inline mr-2' size={16} />
                    Full Name
                  </label>
                  <input
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={!editing}
                    className={`w-full px-4 py-3 rounded-lg border-2 transition-all ${
                      editing
                        ? 'border-purple-300 bg-white focus:border-purple-500 focus:outline-none'
                        : 'border-gray-200 bg-gray-50 text-gray-600'
                    }`}
                    placeholder='Your full name'
                  />
                </div>

                {/* Email */}
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    <LuMail className='inline mr-2' size={16} />
                    Email
                  </label>
                  <input
                    type='email'
                    name='email'
                    value={formData.email}
                    disabled
                    className='w-full px-4 py-3 rounded-lg border-2 border-gray-200 bg-gray-50 text-gray-600'
                  />
                  <p className='text-xs text-gray-500 mt-1'>Email cannot be changed</p>
                </div>

                {/* Phone */}
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    <LuPhone className='inline mr-2' size={16} />
                    Phone
                  </label>
                  <input
                    type='tel'
                    name='phone'
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={!editing}
                    className={`w-full px-4 py-3 rounded-lg border-2 transition-all ${
                      editing
                        ? 'border-purple-300 bg-white focus:border-purple-500 focus:outline-none'
                        : 'border-gray-200 bg-gray-50 text-gray-600'
                    }`}
                    placeholder='Your phone number'
                  />
                </div>

                {/* Location */}
                <div>
                  <label className='block text-sm font-semibold text-gray-700 mb-2'>
                    <LuMapPin className='inline mr-2' size={16} />
                    Location
                  </label>
                  <input
                    type='text'
                    name='location'
                    value={formData.location}
                    onChange={handleInputChange}
                    disabled={!editing}
                    className={`w-full px-4 py-3 rounded-lg border-2 transition-all ${
                      editing
                        ? 'border-purple-300 bg-white focus:border-purple-500 focus:outline-none'
                        : 'border-gray-200 bg-gray-50 text-gray-600'
                    }`}
                    placeholder='Your location'
                  />
                </div>
              </div>

              {/* Action Buttons */}
              {editing && (
                <div className='flex gap-3 mt-8'>
                  <button
                    onClick={handleSaveProfile}
                    disabled={loading}
                    className='flex-1 px-6 py-3 bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:scale-100 disabled:opacity-50 disabled:cursor-not-allowed'
                  >
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button
                    onClick={() => {
                      setEditing(false);
                      setFormData({
                        name: user?.fullName || '',
                        email: user?.email || '',
                        phone: user?.phone || '',
                        location: user?.location || '',
                      });
                    }}
                    disabled={loading}
                    className='flex-1 px-6 py-3 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-300 text-gray-700 rounded-lg font-semibold transition-all disabled:cursor-not-allowed'
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Account Information Card */}
        <div className='mt-8 card rounded-2xl p-8 bg-linear-to-br from-purple-50 to-purple-100 border-2 border-purple-200'>
          <h3 className='text-lg font-semibold text-purple-900 mb-4'>Account Information</h3>
          <div className='grid grid-cols-2 gap-6'>
            <div>
              <p className='text-sm text-purple-700 font-semibold'>Member Since</p>
              <p className='text-purple-900 font-bold'>
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>
            <div>
              <p className='text-sm text-purple-700 font-semibold'>Account Status</p>
              <p className='text-green-600 font-bold'>✓ Active</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
