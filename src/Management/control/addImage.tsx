import React, { useState } from 'react';
import { useLocation } from 'react-router';
import { makeApiCall } from '../../makeApiCall.tsx';
import { useNavigate } from 'react-router-dom';
const ImageUpload = () => {
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get('id');
  const navigate = useNavigate();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    if (files.length > 8) {
      alert('You can only upload up to 8 images.');
      return;
    }
    const newImages = Array.from(files).slice(0, 8);
    setImages(newImages);
    const previews = newImages.map(file => URL.createObjectURL(file));
    setImagePreviews(previews);
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);

    setImages(newImages);
    setImagePreviews(newPreviews);
  };
  const handleSubmit = () => {
    if (!id || images.length === 0) return;
    setIsLoading(true);
    const formData = new FormData();

    images.map(image => {
      formData.append('images', image);
    });
    makeApiCall({
      method: 'POST',
      url: `/products/${id}/upload-photos`,
      content: 'multipart',
      data: formData,
      auth: true,
    })
      .then(() => navigate('/admin/products'))
      .catch(error => {
        console.log(error);
      })
      .finally(() => setIsLoading(false));
  };
  return (
    <div>
      <label
        htmlFor="images"
        className="block text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        Product Images (Max 8)
      </label>
      <input
        type="file"
        id="images"
        accept="image/*"
        multiple
        onChange={handleImageChange}
        className="bg-gray-100 dark:bg-gray-800 w-full px-4 py-2 my-1 border rounded-md focus:outline-none"
      />
      {images.length >= 8 && (
        <p className="text-red-500 text-sm mt-1">
          You have reached the maximum limit of 8 images.
        </p>
      )}

      <div className="flex flex-wrap gap-2 my-2">
        {imagePreviews.map((preview, index) => (
          <div key={index} className="relative">
            <img
              src={preview}
              alt={`Preview ${index + 1}`}
              className="w-24 h-24 object-cover rounded-md"
            />
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
      <button
        disabled={isLoading}
        onClick={handleSubmit}
        className={`w-full px-4 py-2 text-white font-semibold rounded-lg shadow-md focus:outline-none ${
          isLoading
            ? 'bg-l-btnHover dark:bg-d-btnHover cursor-not-allowed'
            : 'bg-l-btn dark:bg-d-btn hover:bg-l-btnHover dark:hover:bg-d-btnHover'
        }`}
      >
        {isLoading ? (
          <div className="flex items-center justify-center space-x-2">
            <span>Loading</span>
            <div className="w-4 h-4 border-2 border-l-btnText border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          'Upload'
        )}
      </button>
    </div>
  );
};

export default ImageUpload;
