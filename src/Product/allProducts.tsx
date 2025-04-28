import { useDarkMode } from '../store.tsx';
import NavBar from '../components/navBar.tsx';
import CategoryNavbar from '../components/catNavBar.tsx';
import Footer from '../footer/footer.tsx';
import { useEffect, useState } from 'react';
import { makeApiCall } from '../makeApiCall.tsx';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '@/components/productCard.tsx';

export default function AllProducts() {
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);
  const [products, setProducts] = useState([]);
  const [productsCount, setProductsCount] = useState(0);
  const [searchParams] = useSearchParams();
  const searchContent = searchParams.get('search');
  const searchCategory = searchParams.get('category');
  const [content] = useState(searchContent || undefined);
  const [minPrice, setMinPrice] = useState<number | typeof NaN>();
  const [maxPrice, setMaxPrice] = useState<number | typeof NaN>();
  const [category, setCategory] = useState(searchCategory || undefined);
  const [available, setAvailable] = useState<boolean | undefined>();
  const [page, setPage] = useState(1);
  const itemsPerPage = 30;
  const totalPages = Math.ceil(productsCount / itemsPerPage) || 1;
  const fetchProducts = (
    content?: string,
    minPrice?: number,
    maxPrice?: number,
    category?: string,
    available?: boolean,
  ) => {
    const queryParams = new URLSearchParams({
      page: String(page),
      limit: String(itemsPerPage),
    });
    if (content !== undefined) queryParams.append('content', content);
    if (!isNaN(minPrice)) queryParams.append('minPrice', String(minPrice));
    if (!isNaN(maxPrice)) queryParams.append('maxPrice', String(maxPrice));
    if (category !== undefined) queryParams.append('category', category);
    if (available !== undefined)
      queryParams.append('available', String(available));

    if (content == undefined) {
      makeApiCall({
        method: 'GET',
        url: `/products?${queryParams.toString()}`,
      })
        .then(res => {
          setProductsCount(res.count);
          setProducts(res.products);
        })
        .catch(e => console.log(e));
      return;
    }
    makeApiCall({
      method: 'GET',
      url: `/search?${queryParams.toString()}`,
    })
      .then(res => {
        setProducts(res);
      })
      .catch(e => console.log(e))
      .finally(() => setProductsCount(products.length));
  };
  const handlePrevious = () => {
    if (page > 0) setPage(prev => prev - 1);
  };
  const handleNext = () => {
    if (page < totalPages - 1) setPage(prev => prev + 1);
  };
  useEffect(() => {
    fetchProducts(content, minPrice, maxPrice, category, available);
  }, [page, content]);

  return (
    <div
      className={`grid text-sm sm:text-md bg-l-pbg text-l-primary dark:text-d-primary dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <NavBar />
      <CategoryNavbar />
      <div className={`relative grid w-full px-4 sm:px-6 md:px-10 my-2`}>
        <div className={`px-4 text-2xl font-semibold`}>
          {content
            ? searchContent
              ? `Results for: ${searchContent}`
              : `Category: ${searchCategory}`
            : 'All Products'}
        </div>
        <div className={`flex justify-center p-2 sm:m-2`}>
          <div
            className={`w-1/4 bg-l-sbg m-2 p-2 dark:bg-d-sbg rounded-md hidden md:block`}
          >
            <div>
              <p className="block text-lg p-2 font-semibold ">Filters</p>
              <div className="mt-1 space-y-2">
                <details className="group overflow-hidden rounded-sm  [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-2 p-4 hover:bg-l-btnHover dark:hover:bg-d-btnHover transition">
                    <span className="text-sm font-medium"> Availability </span>

                    <span className="transition group-open:-rotate-180">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </span>
                  </summary>

                  <div className="bg-l-pbg dark:bg-d-pbg rounded-b-md">
                    <header className="flex items-center justify-between py-2 px-4">
                      <span className="text-sm "></span>

                      <button
                        type="button"
                        className="text-sm bg-l-btn  text-l-btnText dark:text-d-btnText hover:bg-l-btnHover dark:bg-d-btn dark:hover:bg-d-btnHover rounded-md p-1 "
                      >
                        Reset
                      </button>
                    </header>

                    <ul className="space-y-1  p-4">
                      <li className="hover:bg-l-btnHover dark:hover:bg-d-btnHover rounded-md">
                        <label
                          htmlFor="FilterAllStock"
                          className="flex items-center cursor-pointer gap-2"
                        >
                          <input
                            type="radio"
                            name="stock"
                            id="FilterAllStock"
                            value="all"
                            onChange={() => {
                              setAvailable(undefined);
                            }}
                            className="size-5 rounded-sm shadow-sm m-2 cursor-pointer accent-l-sbg dark:accent-d-sbg"
                          />
                          <span className="text-sm font-medium">All</span>
                        </label>
                      </li>
                      <li className="hover:bg-l-btnHover dark:hover:bg-d-btnHover rounded-md">
                        <label
                          htmlFor="FilterInStock"
                          className="flex items-center cursor-pointer gap-2"
                        >
                          <input
                            type="radio"
                            name="stock"
                            id="FilterInStock"
                            value="in"
                            onChange={() => {
                              setAvailable(true);
                            }}
                            className="size-5 rounded-sm shadow-sm m-2 cursor-pointer accent-l-sbg dark:accent-d-sbg"
                          />
                          <span className="text-sm font-medium">In Stock</span>
                        </label>
                      </li>
                      <li className="hover:bg-l-btnHover dark:hover:bg-d-btnHover rounded-md">
                        <label
                          htmlFor="FilterOutOfStock"
                          className="flex items-center cursor-pointer gap-2"
                        >
                          <input
                            type="radio"
                            name="stock"
                            id="FilterOutOfStock"
                            value="out"
                            onChange={() => {
                              setAvailable(false);
                            }}
                            className="size-5 rounded-sm shadow-sm m-2 cursor-pointer accent-l-sbg dark:accent-d-sbg"
                          />
                          <span className="text-sm font-medium">
                            Out of Stock
                          </span>
                        </label>
                      </li>
                    </ul>
                  </div>
                </details>
                <details className="group overflow-hidden rounded-sm  [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-2 p-4 hover:bg-l-btnHover dark:hover:bg-d-btnHover transition">
                    <span className="text-sm font-medium"> Price </span>
                    <span className="transition group-open:-rotate-180">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </span>
                  </summary>

                  <div className="bg-l-pbg dark:bg-d-pbg rounded-b-md">
                    <header className="flex items-center justify-between p-4">
                      <span className="text-sm ">
                        The highest price is 3500 EGP
                      </span>

                      <button
                        type="button"
                        className="text-sm text-l-btnText bg-l-btn dark:text-d-btnText hover:bg-l-btnHover dark:bg-d-btn dark:hover:bg-d-btnHover rounded-md p-1 "
                        onClick={() => {
                          setMaxPrice(NaN);
                          setMinPrice(NaN);
                        }}
                      >
                        Reset
                      </button>
                    </header>

                    <div className=" p-4">
                      <div className="flex justify-between gap-4">
                        <label
                          htmlFor="FilterPriceFrom"
                          className="flex items-center gap-2"
                        >
                          <input
                            type="number"
                            id="FilterPriceFrom"
                            value={Number.isNaN(minPrice) ? '' : minPrice}
                            placeholder="From"
                            onChange={e => {
                              if (isNaN(Number(e.target.value))) return;
                              const val = parseInt(e.target.value, 10);
                              if (
                                val >= 0 &&
                                val < 3500 &&
                                !Number.isNaN(val)
                              ) {
                                setMinPrice(val);
                              } else if (val) {
                                setMinPrice(minPrice);
                              } else {
                                setMinPrice(val);
                              }
                            }}
                            className="w-full rounded-md shadow-xs sm:text-sm p-1 bg-l-sbg dark:bg-d-sbg text-l-btnText dark:text-d-btnText placeholder-l-btnText dark:placeholder-d-btnText outline-0 no-spinner"
                          />
                        </label>

                        <label
                          htmlFor="FilterPriceTo"
                          className="flex items-center gap-2"
                        >
                          <input
                            type="number"
                            value={Number.isNaN(maxPrice) ? '' : maxPrice}
                            id="FilterPriceTo"
                            onChange={e => {
                              if (isNaN(Number(e.target.value))) return;
                              const val = parseInt(e.target.value, 10);
                              if (
                                val >= 0 &&
                                val < 3500 &&
                                !Number.isNaN(val)
                              ) {
                                setMaxPrice(val);
                              } else if (val) {
                                setMaxPrice(maxPrice);
                              } else {
                                setMaxPrice(val);
                              }
                            }}
                            placeholder="To"
                            className="w-full rounded-md shadow-xs sm:text-sm p-1 bg-l-sbg dark:bg-d-sbg text-l-btnText dark:text-d-btnText placeholder-l-btnText dark:placeholder-d-btnText outline-0 no-spinner"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </details>
                <button
                  className=" px-4 py-2 rounded-md mx-2 hover:bg-l-btnHover dark:hover:bg-d-btnHover bg-l-btn text-l-btnText dark:bg-d-btn dark:text-d-btnText"
                  onClick={() =>
                    fetchProducts(
                      content,
                      minPrice,
                      maxPrice,
                      category,
                      available,
                    )
                  }
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
          <div
            className={`relative w-3/4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 pb-8`}
          >
            {products
              ? products.map(product => {
                  return (
                    <ProductCard
                      productId={product.id}
                      itemId={product.items[0].id}
                      image={product.images[0].thumb}
                      title={product.title}
                      price={product.items[0].price}
                    />
                  );
                })
              : 'No results Found'}
          </div>
        </div>
        <div className="absolute z-50 bottom-0 w-full justify-center items-center text-md font-bold flex gap-4">
          <button
            onClick={handlePrevious}
            disabled={page === 1}
            className={`p-1 px-2 rounded-md ${
              page === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-70'
            }`}
          >
            &lt;
          </button>
          Page {page}/{totalPages}
          <button
            onClick={handleNext}
            disabled={page >= totalPages - 1}
            className={`p-1 px-2 rounded-md ${
              page >= totalPages - 1
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:opacity-70'
            }`}
          >
            &gt;
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
