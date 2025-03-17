import { Link, Outlet } from 'react-router-dom';
import React, { useState } from 'react';

export default function Others() {
  const list = ['discount', 'coupon', 'country', 'promo', 'store'];
  const [active, setActive] = useState('discount');

  return (
    <div className="min-h-screen text-sm sm:text-md bg-l-pbg text-l-primary dark:text-d-primary dark:bg-d-pbg">
      <div className={`flex justify-evenly bg-l-sbg dark:bg-d-sbg`}>
        {list.map(e => (
          <>
            <Link
              className={`flex hover:bg-l-btnHover dark:hover:bg-d-btnHover cursor-pointer justify-center p-2 w-full ${active === e ? 'bg-l-btnHover dark:bg-d-btnHover' : ''}`}
              to={e}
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
