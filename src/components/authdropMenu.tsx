import { useState } from 'react';
import { CgProfile } from "react-icons/cg";
import {Link} from "react-router-dom";
function AuthDropdownMenu() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className="ml-auto  inline-block bg-inherit">

            <div onClick={toggleDropdown} className="text-3xl rounded-full p-1 cursor-pointer  bg-inherit">
                <CgProfile />
            </div>
            {isOpen && (
                <ul className="block absolute z-10  p-1 bg-inherit shadow-md shadow-black/20">
                    <li><Link to={"/login"} className={`p-1`}>
                        Login
                    </Link></li>
                    <li><Link to={"/signup"} className={`p-1`}>
                        signup
                    </Link></li>
                </ul>
            )}
        </div>
    );
}

export default AuthDropdownMenu;