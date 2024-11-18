import { useSideMenuState } from '../store.tsx';

export default function DrawerMenu() {
  const isActive = useSideMenuState(state => state.isActive);
  const toggleMenuState = useSideMenuState(state => state.toggleSideMenu);

  return (
    <div>
      {/* Side Menu */}
      <div
        className={`fixed top-0 left-0 z-20 h-full bg-l-sbg dark:bg-d-sbg transition-all ease-in-out duration-300 transform ${
          isActive ? 'translate-x-0' : '-translate-x-full'
        } sm:w-1/5 w-1/2 p-10`} // Transitioning the menu sliding effect
      >
        <nav>
          {/* Add your menu items here */}
          <ul>
            <li className="text-xl text-l-primary dark:text-d-primary">Home</li>
            <li className="text-xl text-l-primary dark:text-d-primary">
              About
            </li>
            <li className="text-xl text-l-primary dark:text-d-primary">
              Services
            </li>
            <li className="text-xl text-l-primary dark:text-d-primary">
              Contact
            </li>
          </ul>
        </nav>
      </div>

      {/* Overlay Button */}
      <button
        onClick={() => toggleMenuState(!isActive)}
        className={`fixed top-0 right-0 w-full h-full bg-black/50 z-10 transition-all ease-in-out duration-300 ${
          isActive ? '' : 'hidden'
        }`}
      ></button>
    </div>
  );
}
