import { useSideMenuState } from '../store.tsx';

export default function DrawerMenu() {
  const isActive = useSideMenuState(state => state.isActive);
  const toggleMenuState = useSideMenuState(state => state.toggleSideMenu);

  return (
    <div>
      <div
        className={`fixed top-0 left-0 z-20 h-full bg-l-sbg dark:bg-d-sbg transition-all ease-in-out duration-300 transform ${
          isActive ? 'translate-x-0' : '-translate-x-full'
        } sm:w-1/5 w-1/2 p-6`}
      >
        <button
          onClick={() => toggleMenuState(!isActive)}
          className="flex items-center justify-center w-8 h-8 rounded-full hover:shadow-black hover:shadow-md focus:outline-none font-bold left ml-auto text-2xl"
        >
          <span className="text-3xl">&times;</span>
        </button>
        <nav>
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

      <button
        onClick={() => toggleMenuState(!isActive)}
        className={`fixed top-0 right-0 w-full h-full bg-black/50 z-10 transition-all ease-in-out duration-300 ${
          isActive ? '' : 'hidden'
        }`}
      ></button>
    </div>
  );
}
