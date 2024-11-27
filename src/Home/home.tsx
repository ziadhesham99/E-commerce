import NavBar from '../components/navBar.tsx';
import { useDarkMode, useIdStore } from '../store.tsx';
import DrawerMenu from '../components/drawerMenu.tsx';
import ProductSlideShow from './products.tsx';
import Footer from '../footer/footer.tsx';
import CategoryNavbar from '../components/catNavBar.tsx';

export default function Home() {
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);
  const id = useIdStore(state => state.userId);
  return (
    <div
      className={`bg-l-pbg text-l-primary dark:text-d-primary dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <DrawerMenu />
      <div className={`grid`}>
        <NavBar />
        <CategoryNavbar />
        <p>the id is{id}</p>
        <ProductSlideShow name={'ziad'} />

        <Footer />
      </div>
    </div>
  );
}
