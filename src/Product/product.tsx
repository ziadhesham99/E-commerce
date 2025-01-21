import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';
import { useDarkMode } from '../store.tsx';

export default function Product() {
  const darkMode = useDarkMode(state => state.isDarkMode);

  return (
    <div
      className={`text-sm sm:text-md bg-l-pbg text-l-primary dark:text-d-primary dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <NavBar />

      <div className={`flex flex-row justify-between mx-[10%]`}>
        <div className={`flex-col`}>
          <div className={`border-b mb-8`}>
            <h1 className={`text-6xl mb-4`}>Price</h1>
            <h2 className={`text-3xl mb-2`}>Description</h2>
            <h3 className={`text-2xl`}>rating</h3>
          </div>
          <h3 className={`text-2xl my-2`}>Category1</h3>
          <h3 className={`text-2xl`}>Category2</h3>
        </div>

        <div className={`flex flex-row justify-end`}>
          <div className={`mr-0 `}>
            <img
              alt="test"
              src="https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif"
              className="h-[400px] w-[400px] object-cover rounded-lg"
            />
          </div>

          <div className={`m-0`}>
            <div className={`w-[80%] justify-center`}>
              <img
                alt="test"
                src="https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif"
                className="h-20 w-20 object-cover rounded-lg "
              />
              <img
                alt="test"
                src="https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif"
                className="h-20 w-20 object-cover rounded-lg"
              />
              <img
                alt="test"
                src="https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif"
                className="h-20 w-20 object-cover rounded-lg"
              />
              <img
                alt="test"
                src="https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif"
                className="h-20 w-20 object-cover rounded-lg"
              />
              <img
                alt="test"
                src="https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif"
                className="h-20 w-20 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
        <div className={`w-full`}></div>
      </div>
      <Footer />
    </div>
  );
}
