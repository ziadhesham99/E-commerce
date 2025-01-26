import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { makeApiCall } from '../../makeApiCall.tsx';
import React, { useState } from 'react';

export default function AddRemove() {
  const [searchParams] = useSearchParams();
  const [categoryName, setCategoryName] = useState('');
  const action = searchParams.get('action');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const showAlert = (name: string) => {
    window.alert(`Successfully added ${name} !`);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    setIsLoading(true);
    e.preventDefault();
    const fetchProducts = async () => {
      try {
        await makeApiCall({
          method: 'POST',
          url: '/categories',
          auth: true,
          data: { name: categoryName },
        });
        showAlert(categoryName);
        setIsLoading(false);
        navigate('/adminPanel/categories');
      } catch (error) {
        console.error('Error fetching products', error);
      }
    };
    fetchProducts().then(() => {});
  };
  return (
    <div>
      <div className={`flex items-center gap-2`}>
        <button
          className={`bg-l-btn hover:bg-l-btnHover rounded-md p-2 dark:bg-d-btn dark:hover:bg-d-btnHover`}
        >
          <Link to="/adminPanel/categories">Back</Link>
        </button>
      </div>
      <div className={`flex justify-center`}>
        <form onSubmit={handleSubmit} className={`w-2/3  grid`}>
          <input
            type="text"
            id="categoryName"
            value={categoryName}
            onChange={e => setCategoryName(e.target.value)}
            required
            className="w-full text-l-formText_Focus dark:text-d-formText_Focus px-4 py-2 my-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
            placeholder="Enter The CategoryName"
          />
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none shadow-lg shadow-l-btnShadow dark:shadow-d-btnShadow
            ${
              isLoading
                ? 'bg-l-btnHover dark:bg-d-btnHover cursor-not-allowed'
                : 'bg-l-btn dark:bg-d-btn hover:bg-l-btnHover dark:hover:bg-d-btnHover'
            }`}
          >
            Add New
          </button>
        </form>
      </div>
    </div>
  );
}
