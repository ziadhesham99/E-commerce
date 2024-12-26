import { useSideMenuState, useDarkMode } from '../store.tsx';
import { FaRegSun } from 'react-icons/fa';
import { FaMoon } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import LanguageSwitcher from '../language/LanguageSwitcher.tsx';
export default function DrawerMenu() {
  const isActive = useSideMenuState(state => state.isActive);
  const toggleMenuState = useSideMenuState(state => state.toggleSideMenu);
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);
  const toggleDarkMode = useDarkMode(state => state.toggleDarkMode);

  return (
    <>
      <div
        className={`fixed top-0 left-0 z-50 h-full bg-l-sbg dark:bg-d-sbg transition-all ease-in-out duration-300 transform ${
          isActive ? 'translate-x-0' : '-translate-x-full'
        }  w-1/2 md:w-1/3 lg:w-1/5 px-4 py-2`}
      >
        <button
          onClick={() => toggleMenuState(!isActive)}
          className="flex items-center justify-center px-2 rounded-full hover:shadow-black lg:hover:shadow-md focus:outline-none font-bold left ml-auto text-2xl"
        >
          <span className="text-3xl">&times;</span>
        </button>
        <nav>
          <ul>
            <li className="text-xl text-l-primary dark:text-d-primary p-1.5 pt-0">
              <Link to={'/'}>Home</Link>
            </li>
            <li className="text-xl text-l-primary dark:text-d-primary p-1.5">
              About
            </li>
            <li className="text-xl text-l-primary dark:text-d-primary p-1.5">
              Services
            </li>
            <li className="text-xl text-l-primary dark:text-d-primary p-1.5">
              Contact
            </li>
            <li>
              <LanguageSwitcher />
            </li>
            <li>
              <button
                onClick={() => toggleDarkMode(!darkMode)}
                className=" flex w-full text-2xl hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none rounded-full transition ease-in-out "
                aria-label={
                  darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'
                }
              >
                <div className={`p-1.5`}>
                  {darkMode ? <FaMoon /> : <FaRegSun />}
                </div>
                <p className={`text-xl p-1.5`}>{darkMode ? 'Night' : 'Day'}</p>
              </button>
            </li>
          </ul>
        </nav>
      </div>
      <button
        onClick={() => toggleMenuState(!isActive)}
        className={`fixed top-0 right-0 w-full h-full bg-black/50 z-40 transition-all ease-in-out duration-300  ${isActive ? '' : 'hidden'}`}
      ></button>
    </>
  );
}
