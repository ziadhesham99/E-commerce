import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
const productsCarousel = [
  {
    id: 1,
    name: 'Product 1',
    image: 'https://ae-pic-a1.aliexpress-media.com/kf/S65c9c4a722e3446480d1b10529e0d293f.jpg_960x960q75.jpg_.avif',
    price: '$19.99',
  },
  {
    id: 2,
    name: 'Product 2',
    image: 'https://ae-pic-a1.aliexpress-media.com/kf/Sd183f7319f38497c8adb685cfd670704h.jpg_960x960q75.jpg_.avif',
    price: '$29.99',
  },
  {
    id: 3,
    name: 'Product 3',
    image: 'https://ae-pic-a1.aliexpress-media.com/kf/S253dc0d1a10b4bb582ecd2fc128439a7M.jpg_960x960q75.jpg_.avif',
    price: '$39.99',
  },
  {
    id: 4,
    name: 'Product 4',
    image: 'https://ae-pic-a1.aliexpress-media.com/kf/S97109411e4594f6b9e77f9c94e264049U.jpg_960x960q75.jpg_.avif',
    price: '$49.99',
  },
  {
    id: 5,
    name: 'Product 5',
    image: 'https://ae-pic-a1.aliexpress-media.com/kf/S79dbdb5991764cbd9bc9f94ed34f1849V.jpg_960x960q75.jpg_.avif',
    price: '$59.99',
  }
];




const ProductSlideShow = () => {

  return(

      <Carousel
        responsive={{superLargeDesktop: { breakpoint: { max: 4000, min: 1921 }, items: 6 },
        desktop: { breakpoint: { max: 1920, min: 1024 }, items: 4 },
        tablet: { breakpoint: { max: 1024, min: 640 }, items: 3 },
        mobile: { breakpoint: { max: 640, min: 0 }, items: 2 },}}

        arrows

        className={`py-4 w-11/12 sm:w-5/6 mx-auto z-20`}
      >
        {productsCarousel.map((product)=> (<div
              key={product.id}
              className={`p-4 bg-l-sbg dark:bg-d-sbg rounded-lg shadow-lg m-2
                `}

            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover rounded-t-lg"
              />
              <h3 className="mt-2 font-bold ">
                {product.name}
              </h3>
              <p className="">{product.price}</p>
            </div>
          )
        )}

      </Carousel>
  );

};

export default ProductSlideShow;
