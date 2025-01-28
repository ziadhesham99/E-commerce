import React, { useState } from 'react';
import { FaCartPlus, FaTrashAlt } from 'react-icons/fa';
import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';
import { useDarkMode } from '../store.tsx';

function Cart() {
  const darkMode = useDarkMode(state => state.isDarkMode);
  const products = [
    {
      id: 1,
      name: 'Green Sneakers',
      price: 50,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 2,
      name: 'Black Hat',
      price: 30,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 3,
      name: 'White T-shirt',
      price: 25,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 4,
      name: 'Green Jacket',
      price: 60,
      image: 'https://via.placeholder.com/150',
    },
  ];

  const [cartItems, setCartItems] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState('');

  const addToCart = product => {
    setCartItems(prevItems => {
      const itemExists = prevItems.find(item => item.id === product.id);
      if (itemExists) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = id => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id
          ? { ...item, quantity: newQuantity > 0 ? newQuantity : 1 }
          : item,
      ),
    );
  };

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <div
      className={`min-h-screen bg-l-pbg dark:bg-d-pbg text-l-primary dark:text-d-primary ${darkMode ? 'dark' : ''}`}
    >
      <NavBar />
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-l-primary dark:text-d-primary text-center">
          Shopping Cart
        </h1>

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
                onClick={() => addToCart(product)}
                className="mt-3 bg-l-btn dark:bg-d-btn text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-l-btnHover dark:hover:bg-d-btnHover transition-colors"
              >
                <FaCartPlus /> Add to Cart
              </button>
            </div>
          ))}
        </div>

        <div className="border p-4 rounded-lg shadow-lg bg-l-sbg dark:bg-d-sbg">
          <h2 className="text-2xl font-bold mb-4 text-l-primary dark:text-d-primary">
            Your Cart
          </h2>
          {cartItems.length === 0 ? (
            <p className="text-l-primary dark:text-d-primary">
              Your cart is empty
            </p>
          ) : (
            <>
              {cartItems.map(item => (
                <div
                  key={item.id}
                  className="flex justify-between items-center my-4 border-b pb-4"
                >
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
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="bg-l-btn dark:bg-d-btn px-2 py-1 rounded text-white"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="bg-l-btn dark:bg-d-btn px-2 py-1 rounded text-white"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-l-primary dark:text-d-primary"
                  >
                    <FaTrashAlt size={20} />
                  </button>
                </div>
              ))}
              <div className="flex justify-between items-center mt-6">
                <h3 className="text-xl font-bold text-l-primary dark:text-d-primary">
                  Total:
                </h3>
                <span className="text-xl font-bold text-l-secondary dark:text-d-secondary">
                  ${total.toFixed(2)}
                </span>
              </div>
            </>
          )}
        </div>

        <div className="border p-4 rounded-lg shadow-lg bg-l-sbg dark:bg-d-sbg mt-6">
          <h2 className="text-2xl font-bold mb-4 text-l-primary dark:text-d-primary">
            Payment Method
          </h2>
          <div className="space-y-4">
            <label className="flex items-center gap-4">
              <input
                type="radio"
                name="payment"
                value="creditCard"
                onChange={e => setSelectedPayment(e.target.value)}
                className="form-radio text-l-primary dark:text-d-primary"
              />
              <span className="text-l-primary dark:text-d-primary">
                Credit Card
              </span>
            </label>
            <label className="flex items-center gap-4">
              <input
                type="radio"
                name="payment"
                value="paypal"
                onChange={e => setSelectedPayment(e.target.value)}
                className="form-radio text-l-primary dark:text-d-primary"
              />
              <span className="text-l-primary dark:text-d-primary">PayPal</span>
            </label>
            <label className="flex items-center gap-4">
              <input
                type="radio"
                name="payment"
                value="cod"
                onChange={e => setSelectedPayment(e.target.value)}
                className="form-radio text-l-primary dark:text-d-primary"
              />
              <span className="text-l-primary dark:text-d-primary">
                Cash on Delivery
              </span>
            </label>
          </div>
          {selectedPayment && (
            <p className="mt-4 text-l-primary dark:text-d-primary">
              Selected Payment Method: {selectedPayment}
            </p>
          )}
          <button className="bg-l-btn my-2 px-4 py-2 text-xl rounded text-green-600">
            Submit
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Cart;
