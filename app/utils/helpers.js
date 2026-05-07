const API_BASE_URL='http://localhost:5005';

export const getImageUrl = (imagePath) =>{
    if(!imagePath || imagePath.includes('undefined')) {
        return "https://via.placeholder.com/150?text=No+Image"; // Return a default image URL if the path is invalid
    }
    if(imagePath.startsWith('http')) {
        return imagePath; // If it's already a full URL, return it as is
    }
    const hasUploads = imagePath.includes('/uploads/');
    if(hasUploads) {
        return `${API_BASE_URL}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
    }   
    else{
        return `${API_BASE_URL}/uploads/${imagePath}`;
    }

};