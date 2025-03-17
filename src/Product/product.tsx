import { useDarkMode } from '../store.tsx';
import React, { useEffect, useState } from 'react';
import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';
import { FaTrashAlt } from 'react-icons/fa';
import ProductSlideShow from '../components/productsCarousel.tsx';
import { useTranslation } from 'react-i18next';

const ImageHoverProject: React.FC<{
  imageSrc: string;
  onHover: (src: string) => void;
}> = ({ imageSrc, onHover }) => {
  return (
    <div className="relative flex flex-col justify-center items-center p-4">
      {/* Original image div */}
      <div
        onMouseEnter={() => onHover(imageSrc)}
        className={`w-[80%] justify-center`}
      >
        <img
          src={imageSrc}
          alt="Original"
          className="h-16 sm:h-20 sm:w-20 w-16 ml-2 -mb-6 p-1 object-cover cursor-pointer bg-gradient-to-r hover:from-red-600 hover:to-violet-600 rounded-lg opacity-60 hover:opacity-100 transition duration-100 hover:duration-200"
        />
      </div>
    </div>
  );
};

// Parent component with multiple original images (function-based)
export default function Product() {
  const { t } = useTranslation();
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const darkMode = useDarkMode(state => state.isDarkMode);

  interface RatingProps {
    maxRating: number;
  }

  const Rating: React.FC<RatingProps> = ({ maxRating }) => {
    const [rating, setRating] = useState(0);

    const handleClick = (rate: number) => {
      setRating(rate);
    };
    return (
      <div className="flex space-x-2">
        {Array.from({ length: maxRating }, (_, index) => (
          <button
            key={index}
            onClick={() => handleClick(index + 1)}
            className={`${
              rating > index ? 'text-yellow-500' : 'text-gray-400'
            }`}
          >
            ★
          </button>
        ))}
        <p>{rating}.0</p>
      </div>
    );
  };
  const products = [
    {
      id: 1,
      name: 'Product 1',
      image:
        'https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif',
      price: '100',
      salePrice: '80',
      offer: 'sale 20%',
    },
  ];

  const imageSrcs = [
    'https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif',
    'https://ae-pic-a1.aliexpress-media.com/kf/Sd183f7319f38497c8adb685cfd670704h.jpg_960x960q75.jpg_.avif',
    'https://ae-pic-a1.aliexpress-media.com/kf/S253dc0d1a10b4bb582ecd2fc128439a7M.jpg_960x960q75.jpg_.avif',
    'https://ae-pic-a1.aliexpress-media.com/kf/S97109411e4594f6b9e77f9c94e264049U.jpg_960x960q75.jpg_.avif',
    'https://ae-pic-a1.aliexpress-media.com/kf/S79dbdb5991764cbd9bc9f94ed34f1849V.jpg_960x960q75.jpg_.avif',
  ];

  const handleMouseEnter = (src: string) => {
    setHoveredImage(src);
  };

  useEffect(() => {
    setHoveredImage(imageSrcs[0]);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPosition({ x, y });
  };
  useEffect(() => {
    setZoomPosition({ x: 0, y: 0 });
  }, []);

  const [cartItems, setCartItems] = useState([]),
    addToCart = product => {
      setCartItems(prevItems => {
        const itemExists = prevItems.find(item => item.id === product.id);
        if (itemExists) {
          return prevItems.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        } else {
          return [...prevItems, { ...product, quantity: 1 }];
        }
      });
    },
    updateQuantity = (id, newQuantity) => {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === id
            ? { ...item, quantity: newQuantity > 0 ? newQuantity : 1 }
            : item,
        ),
      );
    },
    removeFromCart = id => {
      setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    },
    total = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );

  return (
    <div
      className={`text-sm sm:text-md bg-l-pbg text-l-primary dark:text-d-primary dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <NavBar />

      <div className={`flex flex-col my-4`}>
        <div
          className={`flex lg:flex-row xl:flex-row 2xl:flex-row 3xl:flex-row flex-col gap-4 justify-between mx-[10%]`}
        >
          <div className={`flex-col`}>
            <div className={`border-b mb-8`}>
              <h1 className={`text-6xl mb-4`}>{t('price')}</h1>
              <h2 className={`text-3xl mb-2`}>{t('description')}</h2>
              <Rating maxRating={5} />
            </div>
            <h3 className={`text-2xl my-2`}>{t('color')}</h3>
            <h3 className={`text-2xl`}>{t('size')}</h3>
          </div>
          <div className={`flex flex-row justify-end`}>
            {/* Fixed div to display hovered image */}
            {hoveredImage && (
              <div
                className="overflow-hidden rounded-lg"
                onMouseMove={handleMouseMove}
              >
                <img
                  src={hoveredImage}
                  alt="Projected"
                  className="md:h-[400px] w-[400px] object-cover rounded-lg cursor-pointer transition-transform duration-300 transform scale-10 hover:scale-[1.2]"
                  style={{
                    transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  }}
                />
              </div>
            )}

            {/* Render original images */}
            <div className="flex flex-col scrollbar-thin scrollbar-thumb-l-sbg scrollbar-track-l-pbg dark:scrollbar-thumb-d-sbg dark:scrollbar-track-d-pbg justify-around mb-0 -ml-6 h-[300px] sm:h-[350px] md:h-[400px] lg:h-[400px] xl:h-[400px] 2xl:h-[400px] overflow-y-auto">
              {imageSrcs.map((imageSrc, index) => (
                <ImageHoverProject
                  key={index}
                  imageSrc={imageSrc}
                  onHover={handleMouseEnter} // Pass the hover handler to each image
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {products.map(product => (
        <div>
          <button
            onClick={() => addToCart(product)}
            className="mt-3 bg-l-btn dark:bg-d-btn hover:dark:bg-d-btnHover hover:bg-l-btnHover text-l-primary px-4
                                py-2 text-xl rounded-lg flex items-center gap-2
                                transition-colors mx-auto"
          >
            {t('Add to Cart')}
          </button>
          <button
            className="mt-3 bg-l-btn dark:bg-d-btn hover:dark:bg-d-btnHover hover:bg-l-btnHover text-l-primary px-4
                                py-2 text-xl rounded-lg flex items-center gap-2
                                transition-colors mx-auto"
          >
            {t('Add to Wishlist')}
          </button>
        </div>
      ))}
      {cartItems.map(item => (
        <div
          key={item.id}
          className="flex justify-between mx-[10%]
                                items-center my-4 border-b pb-4"
        >
          <img
            src={item.image}
            alt={item.name}
            className="h-20 w-20 object-cover rounded-lg"
          />
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="text-l-primary dark:text-d-primary font-semibold">
              ${item.price}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="bg-l-btn px-2 py-1
                                                rounded text-green-600"
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="bg-l-btn px-2 py-1 rounded text-green-600"
              >
                +
              </button>
            </div>
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-l-primary"
          >
            <FaTrashAlt
              size={20}
              className={`dark:bg-d-secondary rounded p-5/6`}
            />
          </button>
        </div>
      ))}
      <div className="flex justify-between items-center mt-6 mx-[10%]">
        <h3 className="text-xl font-bold text-l-primary dark:text-d-primary">
          {t('Total')} :
        </h3>
        <span className="text-xl font-bold text-l-primary dark:text-d-primary">
          ${total.toFixed(2)}
        </span>
      </div>
      {cartItems.map(item => (
        <button
          className="bg-l-btn mb-2 px-4 py-2 text-xl rounded text-green-600 mx-[10%]"
          onClick={() => removeFromCart(item.id)}
        >
          {t('submit')}
        </button>
      ))}

      <h2 className={`text-3xl my-2 mx-[10%]`}>{t('Recommended')}</h2>
      <ProductSlideShow />

      <Footer />
    </div>
  );
}
