import { useEffect, useState } from 'react';
import { makeApiCall } from '../../makeApiCall.tsx';
import { Link } from 'react-router-dom';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [productsCount, setProductsCount] = useState(0);
  const [page, setPage] = useState(0);
  const itemsPerPage = 15;
  const totalPages = Math.ceil(productsCount / itemsPerPage) || 1;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await makeApiCall({
          method: 'GET',
          url: '/products',
          auth: true,
          data: { limit: itemsPerPage, page: page },
        });
        setProducts(res.products || []);
        setProductsCount(res.count || 0);
      } catch (error) {
        console.error('Error fetching products', error);
      }
    };
    fetchProducts().then(() => {});
  }, [page]);

  const handlePrevious = () => {
    if (page > 0) setPage(prev => prev - 1);
  };
  const handleNext = () => {
    if (page < totalPages - 1) setPage(prev => prev + 1);
  };

  return (
    <div>
      <div>
        <div className={`mb-4`}>Total Products: {productsCount}</div>
        <ul>
          <li className="flex gap-2 items-center px-2 py-1 bg-l-sbg dark:bg-d-sbg">
            <p className="font-bold border-r-2 w-1/4 border-r-white px-1 overflow-hidden">
              Title
            </p>
            <p className="font-bold border-r-2 w-2/5 border-r-white px-1 overflow-hidden">
              ID
            </p>
            <p className="font-bold w-1/6 overflow-hidden border-r-2  border-r-white">
              Quantity
            </p>
            <p className="font-bold w-1/6 overflow-hidden">Price</p>

            <div className="w-[12%] md:w-[8%]"></div>
          </li>
          {products.map((product, index) => (
            <li
              key={index}
              className="flex gap-2 items-center px-2 py-1 bg-l-sbg dark:bg-d-sbg"
            >
              <p className="font-bold border-r-2 w-1/4 border-r-white px-1 overflow-hidden">
                {product.title}
              </p>
              <p className="font-bold border-r-2 w-2/5 border-r-white px-1 overflow-hidden">
                {product.id}
              </p>
              <p className="font-bold w-1/6 overflow-hidden border-r-2 border-r-white">
                {product.quantity}
              </p>
              <p className="font-bold w-1/6 overflow-hidden">{product.price}</p>

              <div className="w-[12%] md:w-[8%]"></div>
            </li>
          ))}
        </ul>
        <div className="absolute bottom-0 left-[50%] transform -translate-x-1/2 text-md font-bold flex items-center gap-4">
          <button
            onClick={handlePrevious}
            disabled={page === 0}
            className={`p-1 px-2 rounded-md ${
              page === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-70'
            }`}
          >
            &lt;
          </button>
          Page {page + 1}/{totalPages}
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
        <div className={`absolute right-0 bottom-0 grid`}>
          <Link
            to="/adminPanel/add_remove?action=addCategory"
            className={` bg-green-800 hover:bg-green-500 rounded-md p-2 m-2`}
          >
            Add Category
          </Link>
          <Link
            to="/adminPanel/add_remove?action=removeCategory"
            className={` bg-red-800 hover:bg-red-500 rounded-md p-2 m-2`}
          >
            Remove Category
          </Link>
          <Link
            to="/adminPanel/add_remove?action=addProduct"
            className={` bottom-0 bg-green-800 hover:bg-green-500 rounded-md p-2 m-2`}
          >
            Add Product
          </Link>
        </div>
      </div>
    </div>
  );
}
