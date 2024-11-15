import {useSideMenuState} from "../store.tsx";


export default function DrawerMenu(){
    const isActive = useSideMenuState((state)=>state.isActive)
    const toggleMenuState = useSideMenuState((state)=>state.toggleSideMenu)
    // const darkMode:boolean = useDarkMode((state)=>state.isDarkMode)
    return (
        <div className={`grid z-10 ${isActive ? "" : "hidden"}`}>
            <div
            className={`h-full  sm:w-1/5 w-1/2 fixed z-10 top-0 left-0 pl-10 bg-l-sbg dark:bg-d-sbg`}>
        </div>
            <button onClick={()=>toggleMenuState(!isActive)} className="h-full sm:w-4/5 w-1/2  z-10 fixed botton-0 top-0 right-0 bg-black/35"></button>
        </div>
    )
}