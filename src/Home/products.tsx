import React, {useRef,useEffect , useState} from 'react';
// import { useDarkMode } from '../store.tsx';
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from 'react-icons/bs';

const products = [
  {
    id: 1,
    name: 'Product 1',
    image: 'https://via.placeholder.com/150',
    price: '$19.99',
  },
  {
    id: 2,
    name: 'Product 2',
    image: 'https://via.placeholder.com/150',
    price: '$29.99',
  },
  {
    id: 3,
    name: 'Product 3',
    image: 'https://via.placeholder.com/150',
    price: '$39.99',
  },
  {
    id: 4,
    name: 'Product 4',
    image: 'https://via.placeholder.com/150',
    price: '$49.99',
  },
  {
    id: 5,
    name: 'Product 5',
    image: 'https://via.placeholder.com/150',
    price: '$59.99',
  },
  {
    id: 6,
    name: 'Product 1',
    image: 'https://via.placeholder.com/150',
    price: '$19.99',
  },
  {
    id: 7,
    name: 'Product 2',
    image: 'https://via.placeholder.com/150',
    price: '$29.99',
  },
  {
    id: 8,
    name: 'Product 3',
    image: 'https://via.placeholder.com/150',
    price: '$39.99',
  },
  {
    id: 9,
    name: 'Product 4',
    image: 'https://via.placeholder.com/150',
    price: '$49.99',
  },
  {
    id: 10,
    name: 'Product 5',
    image: 'https://via.placeholder.com/150',
    price: '$59.99',
  },
  {
    id: 11,
    name: 'Product 1',
    image: 'https://via.placeholder.com/150',
    price: '$19.99',
  },
  {
    id: 12,
    name: 'Product 2',
    image: 'https://via.placeholder.com/150',
    price: '$29.99',
  },
  {
    id: 13,
    name: 'Product 3',
    image: 'https://via.placeholder.com/150',
    price: '$39.99',
  },
  {
    id: 14,
    name: 'Product 4',
    image: 'https://via.placeholder.com/150',
    price: '$49.99',
  },
  {
    id: 15,
    name: 'Product 1000',
    image: 'https://via.placeholder.com/150',
    price: '$59.99',
  },
];




const ProductSlideShow = () => {
  console.log('Component rendered');
  const sliderRef = useRef(null);
  const [itemDisplay , setItemDisplay] = useState(0);
  const [screenWidth , setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      const newWidth = window.innerWidth;
      if (newWidth !== screenWidth) {
        setScreenWidth(newWidth);
      }
    };
    console.log('Resize effect triggered');
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [screenWidth]);

  useEffect(() => {
    if (sliderRef.current) {
      let value = 0;
      if (screenWidth > 990) {
        value = sliderRef.current.getAttribute('item-display-d');
      } else if (screenWidth > 700) {
        value = sliderRef.current.getAttribute('item-display-t');
      } else if (screenWidth > 280) {
        value = sliderRef.current.getAttribute('item-display-m');
      }
      if (value !== itemDisplay) {
        setItemDisplay(value);
      }
    }
    console.log('ScreenWidth effect triggered');
  }, [screenWidth, itemDisplay]);
  //const count = 0;
  // const margin = 0;



  // const dark mode = useDarkMode(state => state.isDarkMode);

  const nextSlide = () => {
   // setCurrentSlide((prev) => (prev === products.length - 1 ? prev : prev + 1));
  };

  const prevSlide = () => {
   // setCurrentSlide((prev) => (prev === 0 ? prev : prev - 1));
  };
  return (
    <div className="relative flex justify-center items-center w-full h-96 overflow-hidden">
      <BsArrowLeftCircleFill
        onClick={prevSlide}
        className="absolute w-[2rem] h-[2rem] hover:cursor-pointer left-1 z-20 "
      />
      <div item-display-d="4" item-display-t="3" item-display-m="1" ref={sliderRef}
           className={`slider-container relative overflow-x-hidden h-44`}>
        <div className={`slider-width absolute flex items-start justify-start left-0 top-0 transition ease-in-out`}>
          {products.map((product)=> (<div
                key={product.id}
                className={` w-64 h-auto p-4 bg-d-sbg rounded-lg shadow-lg m-2
                `}

              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover rounded-t-lg"
                />
                <h3 className="mt-2 text-lg font-bold text-gray-800">
                  {product.name}
                </h3>
                <p className="text-gray-600">{product.price}</p>
              </div>
            )
          )}
        </div>

      </div>

      <BsArrowRightCircleFill
        onClick={nextSlide}
        className="absolute w-[2rem] h-[2rem] hover:cursor-pointer right-1 z-20 "
      />
    </div>
  );
};

export default ProductSlideShow;
