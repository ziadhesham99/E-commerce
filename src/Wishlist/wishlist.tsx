import React, { useState } from 'react';
import { FaHeart, FaShoppingCart, FaTrashAlt } from 'react-icons/fa';
import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';
import { useDarkMode } from '../store.tsx';
import { Link } from 'react-router-dom';
import { t } from 'i18next';

function Wishlist() {
  const products = [
    {
      id: 1,
      name: 'Product 1',
      image:
        'https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif',
      price: '100',
    },
    {
      id: 2,
      name: 'Product 2',
      image:
        'https://ae-pic-a1.aliexpress-media.com/kf/Sd183f7319f38497c8adb685cfd670704h.jpg_960x960q75.jpg_.avif',
      price: '100',
    },
    {
      id: 3,
      name: 'Product 3',
      image:
        'https://ae-pic-a1.aliexpress-media.com/kf/S253dc0d1a10b4bb582ecd2fc128439a7M.jpg_960x960q75.jpg_.avif',
      price: '100',
    },
    {
      id: 4,
      name: 'Product 4',
      image:
        'https://ae-pic-a1.aliexpress-media.com/kf/S97109411e4594f6b9e77f9c94e264049U.jpg_960x960q75.jpg_.avif',
      price: '100',
    },
    {
      id: 5,
      name: 'Product 5',
      image:
        'https://ae-pic-a1.aliexpress-media.com/kf/S79dbdb5991764cbd9bc9f94ed34f1849V.jpg_960x960q75.jpg_.avif',
      price: '100',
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

  const addToCart = product => {
    console.log(`${product.name} added to cart!`);
  };

  const darkMode = useDarkMode(state => state.isDarkMode);

  return (
    <div
      className={`min-h-screen bg-l-pbg dark:bg-d-pbg text-l-primary dark:text-d-primary ${darkMode ? 'dark' : ''}`}
    >
      <NavBar />
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-center">{t('Wishlist')}</h1>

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
                <FaHeart /> {t('Add to Wishlist')}
              </button>
            </div>
          ))}
        </div>

        <div className="border p-4 rounded-lg shadow-lg bg-l-sbg dark:bg-d-sbg">
          <h2 className="text-2xl font-bold mb-4">{t('Your Wishlist')}</h2>
          {wishlistItems.length === 0 ? (
            <p className="text-l-secondary dark:text-d-secondary">
              {t('Your wishlist is empty')}
            </p>
          ) : (
            wishlistItems.map(item => (
              <div
                key={item.id}
                className="flex justify-between items-center my-4 border-b pb-4"
              >
                <Link to={`/product`} className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 object-cover rounded-lg"
                  />
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-l-primary dark:text-d-primary">
                      {t(`${item.name}`)}
                    </h3>
                    <h4 className="text-l-secondary dark:text-d-primary font-semibold">
                      ${item.price}
                    </h4>
                  </div>
                </Link>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="text-l-primary dark:text-d-primary"
                  >
                    <FaTrashAlt size={20} />
                  </button>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-l-btn dark:bg-d-btn text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-l-btnHover dark:hover:bg-d-btnHover transition-colors"
                  >
                    <FaShoppingCart /> {t('Add to Cart')}
                  </button>
                </div>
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
