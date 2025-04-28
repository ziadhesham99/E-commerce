import { useDarkMode } from '../store.tsx';
import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
export default function AdminPanel() {
  const darkMode = useDarkMode(state => state.isDarkMode);
  const list = ['Users', 'Products', 'Categories', 'Orders', 'Sales', 'Others'];
  const [active, setActive] = useState('Users');
  return (
    <div
      className={`min-h-screen text-sm sm:text-md bg-l-pbg text-l-primary dark:text-d-primary dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <nav
        className={`flex p-2 bg-l-sbg dark:bg-d-sbg border-b-[0.5px] border-b-d-pbg/50`}
      >
        <p className={`px-2 py-1 font-bold text-lg`}>Admin Panel</p>
        <Link
          className={`block content-center ml-auto bg-error text-sm font-medium text-l-btnText dark:text-d-primary px-2 py-1 rounded-md hover:opacity-70`}
          to={'/'}
        >
          leave
        </Link>
      </nav>
      <div className={`flex justify-evenly bg-l-sbg dark:bg-d-sbg`}>
        {list.map(e => (
          <>
            <Link
              className={`flex hover:bg-l-btnHover dark:hover:bg-d-btnHover cursor-pointer justify-center p-2 w-full ${active === e ? 'bg-l-btnHover dark:bg-d-btnHover' : ''}`}
              to={e === 'Others' ? 'others/discount' : e}
              onClick={() => setActive(e)}
            >
              {e}
            </Link>
            <div className={`w-0.5 bg-l-primary dark:bg-d-primary`}></div>
          </>
        ))}
      </div>
      <div className={`p-2`}>
        <Outlet />
      </div>
    </div>
  );
}
