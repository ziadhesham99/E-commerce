import { useEffect, useState } from 'react';
import { makeApiCall } from '../../makeApiCall.tsx';
import { FaTrash } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Discount() {
  const [discounts, setDiscounts] = useState([]);
  const [page, setPage] = useState(0);
  const itemsPerPage = 15;
  const [totalPages, setTotalPages] = useState(1);
  const [isDeleted, setIsDeleted] = useState(false);
  const fetchDiscounts = async () => {
    try {
      const res = await makeApiCall({
        method: 'GET',
        url: '/discount',
        auth: true,
        data: { limit: itemsPerPage, page },
      });
      console.log(res);
      setDiscounts(
        res.sort((a, b) => a.startDateTime.localeCompare(b.StartDateTime)) ||
          [],
      );
      setTotalPages(Math.ceil((res?.total || 0) / itemsPerPage) || 1);
    } catch (error) {
      console.error('Error fetching Coupons:', error);
    }
  };

  useEffect(() => {
    fetchDiscounts();
  }, [page]);

  const handleDelete = async (name: string) => {
    try {
      await makeApiCall({
        method: 'DELETE',
        url: `/discount`,
        data: name,
        auth: true,
      });
      await fetchDiscounts();
    } catch (error) {
      console.error(`Error deleting discount "${name}":`, error);
    }
    setIsDeleted(false);
  };

  const handlePrevious = () => {
    if (page > 0) setPage(prev => prev - 1);
  };

  const handleNext = () => {
    if (page < totalPages - 1) setPage(prev => prev + 1);
  };

  return (
    <div>
      <div>
        <div className="mb-4">Total Discounts: {discounts.length}</div>
        <ul>
          <li className="flex gap-2 items-center px-2 py-1 bg-l-sbg dark:bg-d-sbg">
            <p className="font-bold border-r-2 w-1/4 border-r-white px-1 overflow-hidden">
              Title
            </p>
            <p className="font-bold border-r-2 w-1/4 border-r-white px-1 overflow-hidden">
              End Time
            </p>
            <p className="font-bold w-2/5 px-1 overflow-hidden">Value</p>

            <div className="w-[12%] md:w-[8%]"></div>
          </li>
          {discounts.map((discount, index) => (
            <li key={index} className="flex gap-2 items-center px-2 py-1">
              <p className="font-bold border-r-2 w-1/4 border-r-white px-1 overflow-hidden">
                {discount.products}
              </p>
              <p className="font-bold border-r-2 w-1/4 border-r-white px-1 overflow-hidden">
                {new Date(discount.endDateTime).toLocaleString()}
              </p>
              <p className="font-bold w-1/4  px-1 overflow-hidden">
                {discount.fixedNumber !== 0
                  ? discount.fixedNumber + ' Fixed'
                  : discount.percentage + '%'}
              </p>
              <button
                onClick={() => {
                  handleDelete(discount.products).then(() => {});
                  setIsDeleted(true);
                }}
                disabled={isDeleted}
                className={`w-[12%] md:w-[8%] flex justify-center rounded-md p-1 ml-auto ${isDeleted ? 'disabled:bg-error/80 cursor-not-allowed' : 'bg-error'}`}
              >
                <FaTrash size={20} />
              </button>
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
        <div className="absolute right-0 bottom-0 grid">
          <Link
            to="/adminPanel/others/discount_control"
            className="bg-green-800 hover:bg-green-500 rounded-md p-2 m-2"
          >
            Add Discount
          </Link>
        </div>
      </div>
    </div>
  );
}
