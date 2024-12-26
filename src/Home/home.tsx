import NavBar from '../components/navBar.tsx';
import { useDarkMode } from '../store.tsx';
import DrawerMenu from '../components/drawerMenu.tsx';
import ProductSlideShow from './products.tsx';
import Footer from '../footer/footer.tsx';
import CategoryNavbar from '../components/catNavBar.tsx';
import FocusCarousel from '../components/focusCarousel.tsx';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import LanguageSwitcher from '../language/LanguageSwitcher.tsx';


export default function Home() {

const darkMode: boolean = useDarkMode(state => state.isDarkMode);
// const id = useIdStore(state => state.userId);
const promo = ["Free Delivery For all orders over $99","90 Days Return If goods have problems","Secure Payment 100% secure payment","24/7 Support Dedicated support"];
const { t } = useTranslation();

  return (
    <div className={`grid  bg-l-pbg text-l-primary dark:text-d-primary  dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}>
      <DrawerMenu />
      <NavBar />
      <CategoryNavbar />
      <button onClick={() => {
        i18next.changeLanguage("ar").then(r => console.log(r))
      }}>ar
      </button>
      <button onClick={() => {
        i18next.changeLanguage("en").then(r => console.log(r))
      }}>en
      </button>
      <LanguageSwitcher />
      <div>{t("welcome")} </div>
      <div>{t("welcome")} </div>
      <FocusCarousel />
      <div className={`w-full  p-5`}>
        <div className={` lg:w-full grid grid-cols-2 justify-items-center`}>
          {promo.map((e, i) => {
            return <div key={i}
                        className={`flex p-2 m-2  bg-l-sbg dark:bg-d-sbg rounded-md md:w-2/4 lg:w-1/4`}>{e}</div>
          })}
        </div>
      </div>
      <ProductSlideShow />
      <Footer />

    </div>
  );
}

