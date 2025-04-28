import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDarkMode } from '../store.tsx';
import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';
import { makeApiCall } from '../makeApiCall.tsx';
import ProductSlideShow from '@/components/productsCarousel.tsx';

export default function ProductPage() {
  const [searchParams] = useSearchParams();
  const darkMode = useDarkMode(state => state.isDarkMode);
  const [product, setProduct] = useState<any>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [colors, setColors] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [selectedSize, setSelectedSize] = useState();
  const [selectedColor, setSelectedColor] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [mainImage, setMainImage] = useState<string>('');
  const productId = searchParams.get('id');

  useEffect(() => {
    const fetchProducts = async () => {
      if (productId) {
        try {
          const res = await makeApiCall({
            method: 'GET',
            url: `/products/${productId}`,
          });
          setProduct(res);
          setSelectedItem(res.items[0]);
          setSelectedColor(res.items[0].color || null);
          setSelectedSize(res.items[0].size);
          setMainImage(res.images[4]?.photo || res.images[0]?.photo);

          const collectedColors = res.items.map(item => item.color);
          const collectedSizes = res.items.map(item => item.size);

          setColors([...new Set(collectedColors)]);
          setSizes([...new Set(collectedSizes)]);
        } catch (e) {
          console.error(e);
        }
      }
    };

    fetchProducts();
  }, [productId]);

  const handleAddToCart = () => {
    let itemId;
    setIsLoading(true);

    product.items.map(item => {
      if (selectedSize === item.size) {
        if (selectedColor) {
          if (selectedColor === item.color) {
            itemId = item.id;
          }
        } else {
          itemId = item.id;
        }
      }
    });
    try {
      makeApiCall({
        method: 'POST',
        url: '/cart',
        auth: true,
        data: { productId: productId, quantity: quantity, itemId: itemId },
      }).finally(() => {
        setIsLoading(false);
        alert('added in the cart');
      });
    } catch (e) {
      console.log(e);
    }
  };

  if (!product || !selectedItem) return <div className="p-10">Loading...</div>;
  return (
    <div
      className={`bg-l-pbg dark:bg-d-pbg text-l-primary dark:text-d-primary ${darkMode ? 'dark' : ''}`}
    >
      <NavBar />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-6 sm:p-10 ">
        {/* Image Section */}
        <div className="w-full flex flex-col items-center gap-4">
          <div className="w-full sm:w-[300px] md:w-[400px] lg:w-[440px] h-[440px] rounded-2xl shadow-md overflow-hidden">
            <img
              src={mainImage}
              alt={product.title}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex gap-2 flex-wrap justify-center">
            {product.images.map((img: any, idx: number) => (
              <img
                key={idx}
                src={img.photo}
                alt={`thumb-${idx}`}
                className="w-16 h-16 rounded-md object-cover border hover:scale-105 cursor-pointer"
                onMouseEnter={() => setMainImage(img.photo)}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <p className="text-lg font-semibold text-l-secondary dark:text-d-secondary">
            {selectedItem.price} EGP
          </p>
          <p className="text-sm">
            {selectedItem.store[0].quantity > 0 ? (
              <span className="text-green-600">In Stock</span>
            ) : (
              <span className="text-red-600">Out of Stock</span>
            )}
          </p>

          {/* Size Selector */}
          {product.items?.length > 1 && (
            <div>
              <p className="font-medium">Size:</p>
              <div className="flex gap-2 mt-1 flex-wrap">
                {sizes
                  .filter((value, index, self) => self.indexOf(value) === index)
                  .map((size, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1 rounded-md text-sm border ${
                        selectedSize === size
                          ? 'bg-l-btn text-l-btnText dark:bg-d-btn dark:text-d-btnText'
                          : 'hover:bg-l-btnHover dark:hover:bg-d-btnHover'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
              </div>
            </div>
          )}

          {colors.length > 1 ? (
            <div>
              <p className="font-medium">Color:</p>
              <div className="flex gap-2 mt-1 flex-wrap">
                {colors
                  .filter((value, index, self) => self.indexOf(value) === index)
                  .map((color, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1 rounded-md text-sm border ${
                        selectedColor === color
                          ? 'bg-l-btn text-l-btnText dark:bg-d-btn dark:text-d-btnText'
                          : 'hover:bg-l-btnHover dark:hover:bg-d-btnHover'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
              </div>
            </div>
          ) : (
            ''
          )}

          {/* Quantity */}
          <div className="flex items-center gap-2 mt-4">
            <label htmlFor="qty">Quantity:</label>
            <input
              id={'qty'}
              type="number"
              min={1}
              max={10}
              value={quantity}
              onChange={e => {
                if (parseInt(e.target.value) >= 1) {
                  setQuantity(parseInt(e.target.value));
                } else if (parseInt(e.target.value) < 1) {
                  setQuantity(1);
                } else if (parseInt(e.target.value) > 10) {
                  setQuantity(10);
                }
              }}
              className="w-16 rounded-md p-1 bg-l-sbg dark:bg-d-sbg text-l-btnText dark:text-d-btnText"
            />
          </div>

          <button
            onClick={handleAddToCart}
            disabled={selectedItem.available || isLoading}
            className={`mt-4 w-fit px-6 py-2 rounded-md text-l-btnText  dark:text-d-btnText hover:bg-l-btnHover dark:hover:bg-d-btnHover ${
              isLoading
                ? 'bg-l-btnHover dark:bg-d-btnHover cursor-not-allowed'
                : 'bg-l-btn dark:bg-d-btn'
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <span>Loading</span>
                <div className="w-4 h-4 border-2 border-l-btnText border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              'Add to Cart'
            )}
          </button>

          {/* Description */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold">Description</h2>
            <p className="text-sm mt-1 text-l-secondary dark:text-d-secondary">
              {product.description || 'No description available.'}
            </p>
          </div>
        </div>
      </div>
      <ProductSlideShow name="More Products" />
      <Footer />
    </div>
  );
}
