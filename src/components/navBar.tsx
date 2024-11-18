import { MdMenu } from 'react-icons/md';
import { FaRegSun } from 'react-icons/fa';
import { FaMoon } from 'react-icons/fa6';
import { useDarkMode, useSideMenuState } from '../store.tsx';
import AuthDropdownMenu from './authdropMenu.tsx';
import { useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function NavBar() {
  const location = useLocation();
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);
  const isActive = useSideMenuState(state => state.isActive);
  const toggleMenuState = useSideMenuState(state => state.toggleSideMenu);
  const showNavbar = !['/login', '/signup'].includes(location.pathname);
  const toggleDarkMode = useDarkMode(state => state.toggleDarkMode);

  // State for the search query
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search logic here, like redirecting or making an API call
    console.log('Searching for:', searchQuery);
  };

  return (
    <nav
      className={`flex gap-4 items-center sticky top-0 left-0 p-3 w-full bg-l-sbg dark:bg-d-sbg`}
    >
      <button
        className={`text-3xl rounded-full p-1 ${showNavbar ? '' : 'hidden'}`}
        onClick={() => toggleMenuState(!isActive)}
        aria-label="Toggle side menu"
      >
        <MdMenu />
      </button>

      <form
        onSubmit={handleSearchSubmit}
        className="flex flex-grow justify-center items-center relative"
      >
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search..."
          className="w-1/2 px-4 py-2 border rounded-md text-black focus:outline-none focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
        />
      </form>

      {/* Right Side: Auth Dropdown and Dark Mode */}
      <div className="flex items-center ml-auto">
        {/* Auth Dropdown on the Right */}
        <AuthDropdownMenu />

        <button
          onClick={() => toggleDarkMode(!darkMode)}
          className="text-2xl rounded-full p-1.5"
          aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? <FaMoon /> : <FaRegSun />}
        </button>
      </div>
    </nav>
  );
}
