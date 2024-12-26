import { useState } from 'react';
import { CgProfile } from 'react-icons/cg';
import { Link } from 'react-router-dom';
function AuthDropdownMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className=" items-center bg-inherit inline-block mx-1">
      <div
        onClick={toggleDropdown}
        className="text-3xl p-1  cursor-pointer  bg-inherit hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none rounded-full transition  ease-in-out "
      >
        <CgProfile />
      </div>
      {isOpen && (
        <ul className="block absolute z-10 p-1 bg-inherit shadow-md shadow-black/20">
          <li>
            <Link to={'/auth/login'} className={`p-1 text-xl`}>
              Login
            </Link>
          </li>
          <li>
            <Link to={'/auth/signup'} className={`p-1 text-xl`}>
              signup
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
}

export default AuthDropdownMenu;
