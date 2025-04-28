import React, { useEffect, useState } from 'react';
import { FaTrashAlt } from 'react-icons/fa';
import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';
import { useDarkMode } from '../store.tsx';
import { makeApiCall } from '@/makeApiCall.tsx';
import CatNavBar from '@/components/catNavBar.tsx';
import { useNavigate } from 'react-router-dom';

function Cart() {
  const darkMode = useDarkMode(state => state.isDarkMode);
  const [cartItems, setCartItems] = useState([]);
  const [itemQuantity, setItemQuantity] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isChanged, setIsChanged] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    try {
      makeApiCall({
        method: 'GET',
        url: '/cart',
        auth: true,
      }).then(res => {
        setCartItems(res.productsOnCart);
      });
      const newQuantities = cartItems.map(item => ({
        itemId: item.itemId,
        quantity: item.quantity,
      }));
      setItemQuantity(newQuantities);
    } catch (e) {
      console.log(e);
    }
  }, []);
  const handleCheckOut = () => {
    setIsLoading(true);
    if (!isChanged) {
      try {
        makeApiCall({
          method: 'POST',
          url: '/orders/checkout/cart',
          auth: true,
        })
          .then(res => {
            navigate(`/cart/checkout?id=${res.data.data.id}`);
          })
          .finally(() => {
            setIsLoading(false);
          });
      } catch (e) {
        console.log(e);
      }
    }
  };
  const handleChange = () => {
    itemQuantity.map(item => {
      const match = cartItems.find(cartItem => cartItem.itemId === item.itemId);
      if (match) {
        if (match.quantity === item.quantity) {
          /* empty */
        } else if (match.quantity !== item.quantity) {
          try {
            makeApiCall({
              method: 'POST',
              url: '/cart',
              auth: true,
              data: {
                productId: item.product.id,
                itemId: item.itemId,
                quantity: match.quantity,
              },
            }).then(() => {});
          } catch (e) {
            console.log(e);
          }
        } else {
          return;
        }
      } else {
        try {
          makeApiCall({
            method: 'DELETE',
            url: '/cart',
            auth: true,
            data: { productId: item.product.id, itemId: item.itemId },
          }).then(() => {});
        } catch (e) {
          console.log(e);
        }
      }
    });
    setIsChanged(false);
  };
  const removeFromCart = id => {
    setCartItems(prevItems => prevItems.filter(item => item.itemId !== id));
  };
  const updateQuantity = (id, newQuantity) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.itemId === id
          ? { ...item, quantity: newQuantity > 0 ? newQuantity : 1 }
          : item,
      ),
    );
  };
  const total = cartItems.reduce(
    (acc, item) => acc + item.item.price * item.quantity,
    0,
  );
  return (
    <div
      className={`min-h-screen bg-l-pbg dark:bg-d-pbg text-l-primary dark:text-d-primary ${darkMode ? 'dark' : ''}`}
    >
      <NavBar />
      <CatNavBar />
      <div className="py-8 w-10/12 sm:w-5/6 mx-auto">
        <div className=" my-6 p-4 rounded-lg shadow-lg bg-l-sbg dark:bg-d-sbg">
          <div className={`flex justify-between justify-items-center`}>
            <h2 className="text-2xl font-bold mb-4 text-l-primary dark:text-d-primary">
              Your Cart
            </h2>
            <button
              onClick={handleChange}
              className={`${isChanged ? 'flex' : 'hidden'} w-1/4 md:w-1/6 h-3/4 px-2 py-1 justify-center text-white rounded-lg shadow-md focus:outline-none bg-l-btn dark:bg-d-btn hover:bg-l-btnHover dark:hover:bg-d-btnHover`}
            >
              Save
            </button>
          </div>
          {cartItems.length === 0 ? (
            <p className="text-l-primary dark:text-d-primary">
              Your cart is empty
            </p>
          ) : (
            <>
              {cartItems.map(cartItem => (
                <div
                  key={cartItem.itemId}
                  className="flex justify-between items-center my-4 border-b pb-4"
                >
                  <img
                    src={cartItem.product.images[0].photo}
                    alt={cartItem.product.title}
                    className="h-20 w-20 object-cover rounded-lg"
                  />
                  <div className="flex flex-col md:flex-row md:w-full md:justify-evenly">
                    <h3 className="text-lg font-semibold text-l-primary dark:text-d-primary">
                      {cartItem.product.title}
                    </h3>
                    <p className="text-l-secondary dark:text-d-secondary font-semibold">
                      {cartItem.item.price * cartItem.quantity} EGY
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => {
                          setIsChanged(true);
                          updateQuantity(
                            cartItem.itemId,
                            cartItem.quantity - 1,
                          );
                        }}
                        className="bg-l-btn dark:bg-d-btn px-2 py-1 rounded text-white"
                      >
                        -
                      </button>
                      <span>{cartItem.quantity}</span>
                      <button
                        onClick={() => {
                          setIsChanged(true);
                          updateQuantity(
                            cartItem.itemId,
                            cartItem.quantity + 1,
                          );
                        }}
                        className="bg-l-btn dark:bg-d-btn px-2 py-1 rounded text-white"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(cartItem.itemId)}
                    className="text-l-primary dark:text-d-primary"
                  >
                    <FaTrashAlt size={20} />
                  </button>
                </div>
              ))}
              <div className="flex justify-between items-center mt-6">
                <h3 className="text-xl font-bold text-l-primary dark:text-d-primary">
                  Total :
                </h3>
                <span className="text-xl font-bold text-l-secondary dark:text-d-secondary">
                  {total.toFixed(2)} EGY
                </span>
              </div>
            </>
          )}
        </div>
        <button
          disabled={isLoading || isChanged}
          onClick={handleCheckOut}
          className={`w-full px-4 py-2 text-white font-semibold rounded-lg shadow-md focus:outline-none ${
            isLoading || isChanged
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
            <div>Check Out</div>
          )}
        </button>
      </div>
      <Footer />
    </div>
  );
}

export default Cart;
