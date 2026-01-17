import { API_PATHS  } from "./apiPaths";
import axiosInstance from "./axiosInstance";

const uploadImage = async (imageFile) => {
    const formData = new FormData();

    //Append image file to form data
    formData.append('image', imageFile);

    try {
        // Note: DO NOT set Content-Type header manually with FormData
        // Axios/Browser will automatically set it with proper boundary
        const response = await axiosInstance.post(API_PATHS.IMAGE.UPLOAD_IMAGE, formData);
        return response.data;   //Return response data
    } catch (error) {
        console.error('Error uploading the image:', error);
        throw error;    // Rethrow error for handling
    }
};

export default uploadImage;