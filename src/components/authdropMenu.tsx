import { useEffect, useState } from 'react';
import { CgProfile } from 'react-icons/cg';
import { Link } from 'react-router-dom';
import Cookies from 'js-cookie';
import { makeApiCall } from '../makeApiCall.tsx';





function AuthDropdownMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn , setIsLoggedIn] = useState(false)
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  useEffect(() => {
    if(Cookies.get("userId")){
      setIsLoggedIn(true)
    }else{
      setIsLoggedIn(false)
    }
  }, []);

const  handleLogOut = () =>{
  makeApiCall(
    {
      method: "POST",
      url: "/auth/logout",
      auth: true
    }
  ).then(()=>{
    Cookies.remove('userId');
    window.location.replace('/auth/login');
  })


}
  return (
    <div className=" items-center bg-inherit inline-block mx-1">
      <div
        onClick={toggleDropdown}
        className="text-3xl p-1  cursor-pointer  bg-inherit hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none rounded-full transition  ease-in-out "
      >
        <CgProfile />
      </div>
      {isOpen && isLoggedIn && (
        <ul className="block absolute z-10 p-1 bg-inherit shadow-md shadow-black/20">
          <li>
            <Link to={'/profile'} className={`p-1 text-xl`}>
              Profile
            </Link>
          </li>
          <li>
            <div
              className={`p-1 text-xl cursor-pointer`}
              onClick={()=>{
                handleLogOut()
              }}>
              Logout
            </div>
          </li>
        </ul>
      )}

      {isOpen && !isLoggedIn &&(
        <ul className="block absolute z-10 p-1 bg-inherit shadow-md shadow-black/20">
          <li>
            <Link to={'/auth/login'} className={`p-1 text-xl`}>
              Login
            </Link>
          </li>
          <li>
            <Link to={'/auth/signup'} className={`p-1 text-xl`}>
              Sign Up
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
}

export default AuthDropdownMenu;
