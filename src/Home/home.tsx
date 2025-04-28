import NavBar from '../components/navBar.tsx';
import { useDarkMode } from '../store.tsx';
import ProductSlideShow from '../components/productsCarousel.tsx';
import Footer from '../footer/footer.tsx';
import CategoryNavbar from '../components/catNavBar.tsx';
import FocusCarousel from '../components/focusCarousel.tsx';
//import { useTranslation } from 'react-i18next';

export default function Home() {
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);
  const promo = [
    'Free Delivery For all orders over $99',
    '90 Days Return If goods have problems',
    'Secure Payment 100% secure payment',
    '24/7 Support Dedicated support',
  ];
  //const { t } = useTranslation();
  return (
    <div
      className={`grid text-sm sm:text-md bg-l-pbg text-l-primary dark:text-d-primary  dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <NavBar />
      <CategoryNavbar />
      <FocusCarousel />
      <div className={`w-full justify-center items-center flex`}>
        <div
          className={` w-11/12 sm:w-5/6 grid grid-cols-2 justify-items-center `}
        >
          {promo.map((e, i) => {
            return (
              <div
                key={i}
                className={`flex text-sm sm:text-lg p-2 m-2  bg-l-sbg dark:bg-d-sbg rounded-md md:w-2/4 lg:w-3/4 lg:h-32 justify-center items-center select-none`}
              >
                {e}
              </div>
            );
          })}
        </div>
      </div>

      <ProductSlideShow name="Most Recent" />
      <ProductSlideShow name="Best Seller" />
      <ProductSlideShow name="Special Offers" />
      <Footer />
    </div>
  );
}
