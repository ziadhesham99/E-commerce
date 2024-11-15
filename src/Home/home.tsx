import NavBar from "../components/navBar.tsx";
import {useDarkMode} from "../store.tsx";
import DrawerMenu from "../components/drawerMenu.tsx";

export default function Home(){

const darkMode:boolean = useDarkMode((state)=>state.isDarkMode)
    //getAccessToken();
    return(
        <div className={`bg-l-pbg text-l-primary dark:text-d-primary dark:bg-d-pbg  ${darkMode ? "dark" : ""}`}>
            <DrawerMenu />
            <div className={`grid`}>
                <NavBar/>
            </div>


        </div>
    )
}