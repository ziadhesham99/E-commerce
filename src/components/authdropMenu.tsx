import { useEffect, useState } from 'react';
import { CgProfile } from 'react-icons/cg';
import { Link } from 'react-router-dom';
import Cookies from 'js-cookie';
import { makeApiCall } from '../makeApiCall.tsx';

function AuthDropdownMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(prev => !prev);
  };

  useEffect(() => {
    setIsLoggedIn(Cookies.get('isLoggedIn') === 'true');
  }, [Cookies.get('isLoggedIn')]);

  const handleLogOut = () => {
    makeApiCall({
      method: 'POST',
      url: '/auth/logout',
      auth: true,
    })
      .then(() => {
        Cookies.remove('userId');
        Cookies.remove('isLoggedIn');
        window.location.replace('/auth/login');
      })
      .catch(err => console.error('Logout failed:', err));
  };

  return (
    <div className="relative items-centers inline-block mx-2 bg-inherit">
      <div
        onClick={toggleDropdown}
        className="text-3xl p-1 cursor-pointer bg-inherit hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none rounded-full transition ease-in-out"
      >
        <CgProfile />
      </div>

      {isOpen && (
        <ul className="absolute z-10 p-1 bg-inherit shadow-md shadow-black/20">
          {isLoggedIn ? (
            <center>
              <li>
                <Link to="/profile" className="p-0.5 text-xl block">
                  Profile
                </Link>
              </li>
              <li>
                <div
                  className="p-0.5 text-xl cursor-pointer"
                  onClick={handleLogOut}
                >
                  Logout
                </div>
              </li>
            </center>
          ) : (
            <>
              <li>
                <Link to="/auth/login" className="p-0.5 text-xl block">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/auth/signup" className="p-0.5text-xl block">
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      )}
    </div>
  );
}

export default AuthDropdownMenu;
