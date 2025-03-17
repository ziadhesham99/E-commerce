import { Link, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import { makeApiCall } from '../../makeApiCall.tsx';

export default function DiscountControl() {
  const [productId, setProductId] = useState(null);
  const [categoryName, setCategoryName] = useState('');
  const [tagName, setTagName] = useState('');
  const [fixedNumber, setFixedNumber] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const [startDateTime, setStartDateTime] = useState('');
  const [endDateTime, setEndDateTime] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = e => {
    e.preventDefault();
    setIsLoading(true);
    const startDate = new Date(startDateTime).toISOString();
    const endDate = new Date(endDateTime).toISOString();
    const data = {
      fixedNumber: fixedNumber,
      percentage: percentage,
      startDateTime: startDate,
      endDateTime: endDate,
      productId: productId,
      categoryName: categoryName,
      tagName: tagName,
    };
    console.log(data);
    makeApiCall({
      method: 'POST',
      url: '/discount',
      auth: true,
      data,
    })
      .then(() => navigate('/adminPanel/others/discount'))
      .finally(() => setIsLoading(false));
  };
  return (
    <div className={'p-1'}>
      <Link
        className="bg-l-btn hover:bg-l-btnHover rounded-md p-2 dark:bg-d-btn dark:hover:bg-d-btnHover"
        to={`/adminPanel/discount`}
      >
        Back
      </Link>
      <div className={'flex justify-center'}>
        <form
          onSubmit={handleSubmit}
          className="w-2/3 grid text-l-secondary dark:text-d-secondary"
        >
          <label
            htmlFor="productId"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            By Product ID
          </label>
          <input
            type="text"
            value={productId}
            onChange={e => setProductId(e.target.value)}
            className="w-full px-4 py-2 my-1 border rounded-md focus:outline-none bg-l-sbg dark:bg-d-sbg"
            placeholder="Enter The Product ID"
          />
          <label
            htmlFor="productId"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            By Category Name
          </label>
          <input
            type="text"
            value={categoryName}
            onChange={e => setCategoryName(e.target.value)}
            className="w-full px-4 py-2 my-1 border rounded-md focus:outline-none bg-l-sbg dark:bg-d-sbg"
            placeholder="Enter The Category Name"
          />
          <label
            htmlFor="productId"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            By Tag Name
          </label>
          <input
            type="text"
            value={tagName}
            onChange={e => setTagName(e.target.value)}
            className="w-full px-4 py-2 my-1 border rounded-md focus:outline-none bg-l-sbg dark:bg-d-sbg"
            placeholder="Enter The Tag Name"
          />
          <label
            htmlFor="fixed number"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            Fixed Number
          </label>
          <input
            type="number"
            value={fixedNumber}
            onChange={e => setFixedNumber(parseInt(e.target.value))}
            className="w-full px-4 py-2 my-1 border rounded-md focus:outline-none bg-l-sbg dark:bg-d-sbg"
            placeholder="Enter The Fixed Number"
          />
          <label
            htmlFor="percentage"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            Percentage
          </label>
          <input
            type="number"
            value={percentage}
            onChange={e => setPercentage(parseInt(e.target.value))}
            className="w-full px-4 py-2 my-1 border rounded-md focus:outline-none bg-l-sbg dark:bg-d-sbg"
            placeholder="Enter The Percentage"
          />
          <label
            htmlFor="start date"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            Start Date
          </label>
          <input
            type="datetime-local"
            value={startDateTime}
            required
            onChange={e => setStartDateTime(e.target.value)}
            className="w-full px-4 py-2 my-1 border rounded-md focus:outline-none bg-l-sbg dark:bg-d-sbg"
            placeholder="Enter The start date"
          />
          <label
            htmlFor="end date"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            End Date
          </label>
          <input
            type="datetime-local"
            value={endDateTime}
            required
            onChange={e => setEndDateTime(e.target.value)}
            className="w-full px-4 py-2 my-1 border rounded-md focus:outline-none bg-l-sbg dark:bg-d-sbg"
            placeholder="Enter The end date"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none"
          >
            {isLoading ? 'Adding...' : 'Add Discount'}
          </button>
        </form>
      </div>
    </div>
  );
}
