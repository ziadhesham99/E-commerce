import { MdMenu } from "react-icons/md";
import { FaRegSun } from "react-icons/fa";
import { FaMoon } from "react-icons/fa6";
import {useDarkMode, useSideMenuState} from "../store.tsx";
import AuthDropdownMenu from "./authdropMenu.tsx";
import {useLocation} from 'react-router-dom'
export default function NavBar() {

    const location = useLocation()
    const darkMode:boolean = useDarkMode((state)=>state.isDarkMode)
    const isActive = useSideMenuState((state)=>state.isActive)
    const toggleMenuState = useSideMenuState((state)=>state.toggleSideMenu)
    const showNavbar = !['/login', '/signup'].includes(location.pathname);
    const toggleDarkMode = useDarkMode((state)=>state.toggleDarkMode)

    return (
        <nav className={` flex gap-1.5 sticky top-0 left-0  p-3 w-full bg-l-sbg  dark:bg-d-sbg `}>
            <button className={`text-3xl rounded-full p-1 ${showNavbar?"":"hidden"} `} onClick={() => toggleMenuState(!isActive)}><MdMenu/>
            </button>
            <AuthDropdownMenu />
            <button onClick={() => toggleDarkMode(!darkMode)} className={` text-2xl rounded-full p-1.5`}>{
                darkMode ? <FaMoon/> : <FaRegSun/>}</button>





        </nav>

    )
}