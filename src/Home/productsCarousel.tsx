import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { t } from 'i18next';

const productsCarousel = [
  {
    id: 1,
    name: 'Product 1',
    image:
      'https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif',
    mainPrice: '100',
    salePrice: '80',
    offer: 'sale 20%',
  },
  {
    id: 2,
    name: 'Product 2',
    image:
      'https://ae-pic-a1.aliexpress-media.com/kf/Sd183f7319f38497c8adb685cfd670704h.jpg_960x960q75.jpg_.avif',
    mainPrice: '100',
    salePrice: '80',
    offer: '',
  },
  {
    id: 3,
    name: 'Product 3',
    image:
      'https://ae-pic-a1.aliexpress-media.com/kf/S253dc0d1a10b4bb582ecd2fc128439a7M.jpg_960x960q75.jpg_.avif',
    mainPrice: '100',
    salePrice: '80',
    offer: '',
  },
  {
    id: 4,
    name: 'Product 4',
    image:
      'https://ae-pic-a1.aliexpress-media.com/kf/S97109411e4594f6b9e77f9c94e264049U.jpg_960x960q75.jpg_.avif',
    mainPrice: '100',
    salePrice: '80',
    offer: 'sale 20%',
  },
  {
    id: 5,
    name: 'Product 5',
    image:
      'https://ae-pic-a1.aliexpress-media.com/kf/S79dbdb5991764cbd9bc9f94ed34f1849V.jpg_960x960q75.jpg_.avif',
    mainPrice: '100',
    salePrice: '80',
    offer: '',
  },
  {
    id: 1,
    name: 'Product 1',
    image:
      'https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif',
    mainPrice: '100',
    salePrice: '80',
    offer: 'sale 20%',
  },
  {
    id: 2,
    name: 'Product 2',
    image:
      'https://ae-pic-a1.aliexpress-media.com/kf/Sd183f7319f38497c8adb685cfd670704h.jpg_960x960q75.jpg_.avif',
    mainPrice: '100',
    salePrice: '80',
    offer: '',
  },
  {
    id: 3,
    name: 'Product 3',
    image:
      'https://ae-pic-a1.aliexpress-media.com/kf/S253dc0d1a10b4bb582ecd2fc128439a7M.jpg_960x960q75.jpg_.avif',
    mainPrice: '100',
    salePrice: '80',
    offer: 'sale 20%',
  },
  {
    id: 4,
    name: 'Product 4',
    image:
      'https://ae-pic-a1.aliexpress-media.com/kf/S97109411e4594f6b9e77f9c94e264049U.jpg_960x960q75.jpg_.avif',
    mainPrice: '100',
    salePrice: '80',
    offer: 'sale 20%',
  },
  {
    id: 5,
    name: 'Product 5',
    image:
      'https://ae-pic-a1.aliexpress-media.com/kf/S79dbdb5991764cbd9bc9f94ed34f1849V.jpg_960x960q75.jpg_.avif',
    mainPrice: '100',
    salePrice: '80',
    offer: 'sale 20%',
  },
];

const ProductSlideShow = () => {
  return (
    <Carousel
      infinite={true}
      responsive={{
        superLargeDesktop: { breakpoint: { max: 4000, min: 1921 }, items: 7 },
        desktop: { breakpoint: { max: 1920, min: 1024 }, items: 6 },
        tablet: { breakpoint: { max: 1024, min: 640 }, items: 4 },
        mobile: { breakpoint: { max: 640, min: 0 }, items: 2 },
      }}
      arrows
      className={`py-4 w-11/12 sm:w-5/6 mx-auto z-20`}
      autoPlay={true}
      pauseOnHover={true}
      autoPlaySpeed={3000}
      shouldResetAutoplay={true}
    >
      {productsCarousel.map(product => (
        <div
          key={product.id}
          className={`select-none bg-l-sbg dark:bg-d-sbg rounded-lg shadow-lg m-2 transform transition-transform duration-300 hover:scale-105 hover:shadow-md`}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto object-cover rounded-t-lg"
          />
          <div className={`p-2`}>
            <h3 className="mt-2 sm:font-semibold">{product.name}</h3>
            <div className={`flex gap-2`}>
              <p
                className={`flex gap-1 ${product.offer != '' ? 'opacity-50 line-through font-semibold' : ' font-bold text-lg'}`}
              >
                {product.mainPrice} {t('EGP')}{' '}
              </p>
              <p className={`font-semibold text-red-600`}>
                {' '}
                {t(`${product.offer}`)}
              </p>
            </div>
            <p
              className={` flex gap-1 ${product.offer != '' ? 'font-bold text-lg' : 'text-transparent text-md'}`}
            >
              {t(`${product.salePrice}`)} {t('EGP')}
            </p>
          </div>
        </div>
      ))}
    </Carousel>
  );
};

export default ProductSlideShow;
