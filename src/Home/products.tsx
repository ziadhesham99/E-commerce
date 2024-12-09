import React, { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'; // Importing arrow icons from react-icons
import { useDarkMode } from '../store.tsx';

const products = [
  {
    id: 1,
    name: 'Product 1',
    image: 'https://via.placeholder.com/150',
    price: '$19.99',
  },
  {
    id: 2,
    name: 'Product 2',
    image: 'https://via.placeholder.com/150',
    price: '$29.99',
  },
  {
    id: 3,
    name: 'Product 3',
    image: 'https://via.placeholder.com/150',
    price: '$39.99',
  },
  {
    id: 4,
    name: 'Product 4',
    image: 'https://via.placeholder.com/150',
    price: '$49.99',
  },
  {
    id: 5,
    name: 'Product 5',
    image: 'https://via.placeholder.com/150',
    price: '$59.99',
  },
  {
    id: 6,
    name: 'Product 1',
    image: 'https://via.placeholder.com/150',
    price: '$19.99',
  },
  {
    id: 7,
    name: 'Product 2',
    image: 'https://via.placeholder.com/150',
    price: '$29.99',
  },
  {
    id: 8,
    name: 'Product 3',
    image: 'https://via.placeholder.com/150',
    price: '$39.99',
  },
  {
    id: 9,
    name: 'Product 4',
    image: 'https://via.placeholder.com/150',
    price: '$49.99',
  },
  {
    id: 10,
    name: 'Product 5',
    image: 'https://via.placeholder.com/150',
    price: '$59.99',
  },
  {
    id: 11,
    name: 'Product 1',
    image: 'https://via.placeholder.com/150',
    price: '$19.99',
  },
  {
    id: 12,
    name: 'Product 2',
    image: 'https://via.placeholder.com/150',
    price: '$29.99',
  },
  {
    id: 13,
    name: 'Product 3',
    image: 'https://via.placeholder.com/150',
    price: '$39.99',
  },
  {
    id: 14,
    name: 'Product 4',
    image: 'https://via.placeholder.com/150',
    price: '$49.99',
  },
  {
    id: 15,
    name: 'Product 5',
    image: 'https://via.placeholder.com/150',
    price: '$59.99',
  },
];

const ProductSlideShow = () => {
  const slideShowRef = useRef(null);
  const darkmode = useDarkMode(state => state.isDarkMode);
  const scrollSlideShow = direction => {
    const scrollAmount = 300; // Adjust scroll amount as needed
    if (direction === 'next') {
      slideShowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    } else if (direction === 'prev') {
      slideShowRef.current.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className={`relative `}>
      <button
        onClick={() => scrollSlideShow('prev')}
        className="absolute left-0 top-1/2 transform -translate-y-1/2   p-2 rounded-full hover:bg-gray-200 transition"
      >
        <FaChevronLeft size={24} />
      </button>
      <button
        onClick={() => scrollSlideShow('next')}
        className="absolute right-0 top-1/2 transform -translate-y-1/2  p-2 rounded-full hover:bg-gray-200 transition"
      >
        <FaChevronRight size={24} />
      </button>

      <div
        ref={slideShowRef}
        className={`flex overflow-x-auto whitespace-nowrap py-4  no-scrollbar`}
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {products.map(product => (
          <div
            key={product.id}
            className={`flex-none w-1/4 p-1.5`}
            style={{ scrollSnapAlign: 'start' }}
          >
            <div
              className={` rounded-lg shadow-lg p-4 bg-l-sbg dark:bg-d-sbg ${darkmode ? 'dark' : ''} `}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-32 object-cover rounded-md"
              />
              <h3 className="mt-2 text-lg font-semibold">{product.name}</h3>
              <p className="text-lg">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSlideShow;
