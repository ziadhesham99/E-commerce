import { MdMenu } from 'react-icons/md';
import { FaRegSun } from 'react-icons/fa';
import { FaMoon } from 'react-icons/fa6';
import { useDarkMode, useSideMenuState } from '../store.tsx';
import AuthDropdownMenu from './authdropMenu.tsx';
import { useLocation } from 'react-router-dom';
import SearchBar from './searchBar.tsx';

export default function NavBar() {
  const location = useLocation();
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);
  const toggleDarkMode = useDarkMode(state => state.toggleDarkMode);
  const isActive = useSideMenuState(state => state.isActive);
  const toggleMenuState = useSideMenuState(state => state.toggleSideMenu);
  const showNavbar = !['/login', '/signup'].includes(location.pathname);

  return (
    <nav
      className={`flex gap-4 items-center sticky top-0 left-0 p-3 w-full bg-l-sbg dark:bg-d-sbg shadow-sm dark:shadow-d-pbg shadow-l-pbg/40 z-20`}
    >
      <button
        className={`text-3xl rounded-full p-1 ${showNavbar ? '' : 'hidden'}`}
        onClick={() => toggleMenuState(!isActive)}
        aria-label="Toggle side menu"
      >
        <MdMenu />
      </button>

      <SearchBar />
      <div className="flex items-center ml-auto bg-inherit">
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
