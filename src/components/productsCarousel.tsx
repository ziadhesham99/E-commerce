import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import ProductCard from './productCard.tsx';
import { useEffect, useState } from 'react';
import { makeApiCall } from '@/makeApiCall.tsx';

interface props {
  name: string;
}
const ProductSlideShow = ({ name }: props) => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    let urlParams = '';
    if (name === 'Best Seller') {
      urlParams = '&field=views';
    } else if (name === 'Special Offers') urlParams = '&field=discountId';
    makeApiCall({
      method: 'GET',
      url: `/products?limit=12&page=1${urlParams}`,
    }).then(res => setProducts(res.products));
  }, []);

  return (
    <Carousel
      responsive={{
        superLargeDesktop: { breakpoint: { max: 4000, min: 1921 }, items: 7 },
        desktop: { breakpoint: { max: 1920, min: 1024 }, items: 6 },
        tablet: { breakpoint: { max: 1024, min: 640 }, items: 4 },
        mobile: { breakpoint: { max: 640, min: 0 }, items: 2 },
      }}
      arrows
      className="py-4 w-11/12 sm:w-5/6 mx-auto z-20 overflow-hidden"
    >
      {products.map(product => (
        <div className={`m-2`}>
          {name}
          <ProductCard
            productId={product.id}
            itemId={product.items[0].id}
            key={product.id}
            image={product.images[0].thumb || ''}
            price={product.items[0].price}
            title={product.title}
          />
        </div>
      ))}
    </Carousel>
  );
};

export default ProductSlideShow;
