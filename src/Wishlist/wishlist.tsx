import React, { useState } from 'react';
import { FaHeart, FaTrashAlt } from 'react-icons/fa';
import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';
import { useDarkMode } from '../store.tsx';
import { Link } from 'react-router-dom';

function Wishlist() {
  const products = [
    {
      id: 1,
      name: 'Red Sneakers',
      price: 55,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 2,
      name: 'Blue Hat',
      price: 35,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 3,
      name: 'Black T-shirt',
      price: 20,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 4,
      name: 'Brown Jacket',
      price: 70,
      image: 'https://via.placeholder.com/150',
    },
  ];

  const [wishlistItems, setWishlistItems] = useState([]);

  const addToWishlist = product => {
    setWishlistItems(prevItems => {
      if (!prevItems.find(item => item.id === product.id)) {
        return [...prevItems, product];
      }
      return prevItems;
    });
  };

  const removeFromWishlist = id => {
    setWishlistItems(prevItems => prevItems.filter(item => item.id !== id));
  };
  const darkMode = useDarkMode(state => state.isDarkMode);

  return (
    <div
      className={`min-h-screen bg-l-pbg dark:bg-d-pbg text-l-primary dark:text-d-primary ${darkMode ? 'dark' : ''}`}
    >
      <NavBar />
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-center">Wishlist</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {products.map(product => (
            <div
              key={product.id}
              className="border p-4 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-200 bg-l-sbg dark:bg-d-sbg"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-40 w-full object-cover mb-4 rounded-lg"
              />
              <h2 className="text-lg font-semibold mb-2 text-l-primary dark:text-d-primary">
                {product.name}
              </h2>
              <p className="text-l-secondary dark:text-d-secondary font-semibold">
                ${product.price}
              </p>
              <button
                onClick={() => addToWishlist(product)}
                className="mt-3 bg-l-btn dark:bg-d-btn text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-l-btnHover dark:hover:bg-d-btnHover transition-colors"
              >
                <FaHeart /> Add to Wishlist
              </button>
            </div>
          ))}
        </div>

        <div className="border p-4 rounded-lg shadow-lg bg-l-secondary dark:bg-d-secondary">
          <h2 className="text-2xl font-bold mb-4">Your Wishlist</h2>
          {wishlistItems.length === 0 ? (
            <p className="text-l-secondary dark:text-d-secondary">
              Your wishlist is empty
            </p>
          ) : (
            wishlistItems.map(item => (
              <div
                key={item.id}
                className="flex justify-between items-center my-4 border-b pb-4"
              >
                <Link to={`/product`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 object-cover rounded-lg"
                  />
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-l-primary dark:text-d-primary">
                      {item.name}
                    </h3>
                    <p className="text-l-secondary dark:text-d-secondary font-semibold">
                      ${item.price}
                    </p>
                  </div>
                </Link>
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="text-l-primary dark:text-d-primary"
                >
                  <FaTrashAlt size={20} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Wishlist;
