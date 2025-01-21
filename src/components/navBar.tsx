import { MdMenu } from 'react-icons/md';

import { FiShoppingCart } from 'react-icons/fi';
import { useSideMenuState } from '../store.tsx';
import AuthDropdownMenu from './authdropMenu.tsx';
import { Link, useLocation } from 'react-router-dom';
import SearchBar from './searchBar.tsx';
import DrawerMenu from './drawerMenu.tsx';

export default function NavBar() {
  const location = useLocation();
  const isActive = useSideMenuState(state => state.isActive);
  const toggleMenuState = useSideMenuState(state => state.toggleSideMenu);
  const showNavbar = !['/login', '/signup'].includes(location.pathname);

  return (
    <>
      <DrawerMenu />
      <nav
        className={`flex sticky top-0 left-0 p-3 w-full bg-l-sbg dark:bg-d-sbg shadow-sm dark:shadow-d-pbg shadow-l-pbg/40 z-30 text-l-primary dark:text-d-primary`}
      >
        <button
          className={`text-3xl hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none rounded-full transition ease-in-out ${showNavbar ? '' : 'hidden'}`}
          onClick={() => toggleMenuState(!isActive)}
          aria-label="Toggle side menu"
        >
          <MdMenu />
        </button>

        <SearchBar />
        <AuthDropdownMenu />
        <Link
          to={'/cart'}
          className="text-2xl px-1 pt-2 hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none rounded-full transition ease-in-out "
        >
          <FiShoppingCart />
        </Link>
      </nav>
    </>
  );
}
