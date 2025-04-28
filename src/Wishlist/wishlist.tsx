import React, { useEffect, useState } from 'react';
import { FaShoppingCart, FaTrashAlt } from 'react-icons/fa';
import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';
import { useDarkMode } from '../store.tsx';
import { Link } from 'react-router-dom';
import { t } from 'i18next';
import ProductSlideShow from '../components/productsCarousel.tsx';
import { makeApiCall } from '../makeApiCall.tsx';

function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([]);
  const removeFromWishlist = id => {
    makeApiCall({
      method: 'DELETE',
      url: '/wishlist',
      auth: true,
      data: id,
    }).then(() =>
      setWishlistItems(prevItems => prevItems.filter(item => item.id !== id)),
    );
  };
  useEffect(() => {
    makeApiCall({
      method: 'GET',
      url: '/wishlist',
      auth: true,
    }).then(res => {
      setWishlistItems(res.productsOnWishlist);
    });
  }, []);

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
                    src={item.images.thumb}
                    alt={item.title}
                    className="h-20 w-20 object-cover rounded-lg"
                  />
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-l-primary dark:text-d-primary">
                      {`${item.title}`}
                    </h3>
                    <h4 className="text-l-secondary dark:text-d-primary font-semibold">
                      ${item.items[0].price}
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
                    <FaShoppingCart /> {'Add to Cart'}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <ProductSlideShow />
      </div>
      <Footer />
    </div>
  );
}

export default Wishlist;
