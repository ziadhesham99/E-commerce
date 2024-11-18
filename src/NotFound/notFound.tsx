import { Link } from 'react-router-dom';
import { useDarkMode } from '../store.tsx'; // Assuming you have a hook for dark mode

const NotFoundPage = () => {
  const darkMode = useDarkMode(state => state.isDarkMode); // Fetch dark mode state

  return (
    <div
      className={`flex items-center justify-center min-h-screen bg-l-pbg dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <div className="text-center">
        <h1 className="text-6xl font-bold text-l-primary dark:text-d-primary mb-4">
          404
        </h1>
        <p className="text-xl text-l-secondary dark:text-d-secondary mb-6">
          Oops! The page you're looking for does not exist.
        </p>
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 w-full h-full bg-l-error dark:bg-d-error opacity-30 rounded-full animate-pulse"></div>
          <Link
            to="/"
            className="relative z-10 px-6 py-3 text-lg font-semibold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-lg hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none shadow-lg"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
