import React, { useState } from 'react';
import { CalendarIcon, ShoppingBagIcon } from 'lucide-react';
import { useDarkMode } from '../store.tsx';
import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';
import ProductSlideShow from '../components/productsCarousel.tsx';

const PastOrders: React.FC = () => {
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);

  type Order = {
    id: string;
    date: string;
    total: string;
    items: number;
    status: string;
  };

  const orders: Order[] = [
    {
      id: '001',
      date: '2025-01-20',
      total: '$120.50',
      items: 3,
      status: 'Delivered',
    },
    {
      id: '002',
      date: '2025-01-18',
      total: '$45.00',
      items: 1,
      status: 'Pending',
    },
    {
      id: '003',
      date: '2025-01-15',
      total: '$89.99',
      items: 2,
      status: 'Shipped',
    },
  ];

  const [activeOrder, setActiveOrder] = useState<string | null>(null);

  const toggleDetails = (orderId: string) => {
    setActiveOrder(activeOrder === orderId ? null : orderId);
  };

  return (
    <div
      className={`text-sm sm:text-md bg-l-pbg text-l-primary dark:text-d-primary dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <NavBar />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Your Past Orders</h1>
        <div className="bg-white shadow-lg rounded-lg">
          <div className="p-4">
            <table className="table-auto w-full border-collapse dark:bg-d-pbg">
              <thead>
                <tr className="bg-l-primary dark:bg-d-pbg">
                  <th className="px-4 py-2 text-left text-l-primary dark:text-d-primary ">
                    Order ID
                  </th>
                  <th className="px-4 py-2 text-left text-l-primary dark:text-d-primary">
                    Date
                  </th>
                  <th className="px-4 py-2 text-left text-l-primary dark:text-d-primary">
                    Total
                  </th>
                  <th className="px-4 py-2 text-left text-l-primary dark:text-d-primary">
                    Items
                  </th>
                  <th className="px-4 py-2 text-left text-l-primary dark:text-d-primary">
                    Status
                  </th>
                  <th className="px-4 py-2 text-left text-l-primary dark:text-d-primary">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <React.Fragment key={order.id}>
                    <tr className="hover:bg-l-pbg dark:hover:bg-d-sbg">
                      <td className="px-4 py-2 border-t">{order.id}</td>
                      <td className="px-4 py-2 border-t flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-gray-600" />{' '}
                        {order.date}
                      </td>
                      <td className="px-4 py-2 border-t">{order.total}</td>
                      <td className="px-4 py-2 border-t">{order.items}</td>
                      <td className="px-4 py-2 border-t text-sm font-medium">
                        <span
                          className={`px-2 py-1 rounded-xl ${
                            order.status === 'Delivered'
                              ? 'bg-green-100 text-green-800'
                              : order.status === 'Pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-2 border-t">
                        <button
                          className="flex items-center px-4 py-2 text-sm font-medium border rounded-md shadow-sm hover:bg-l-btnHover dark:hover:bg-d-btnHover"
                          onClick={() => toggleDetails(order.id)}
                        >
                          <ShoppingBagIcon className="w-4 h-4 mr-2" /> View
                          Details
                        </button>
                      </td>
                    </tr>
                    {activeOrder === order.id && (
                      <tr>
                        <td colSpan={6} className="px-4 py-2 border-t">
                          <div className="p-4 rounded-lg shadow-inner bg-l-sbg dark:bg-d-sbg">
                            <h2 className="text-lg font-bold mb-2">
                              Order Details
                            </h2>
                            <p>Order ID: {order.id}</p>
                            <p>Date: {order.date}</p>
                            <p>Total: {order.total}</p>
                            <p>Items: {order.items}</p>
                            <p>Status: {order.status}</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <h1 className="text-2xl font-bold mx-[10%] mt-4">See more</h1>
      <ProductSlideShow />
      <Footer />
    </div>
  );
};

export default PastOrders;
