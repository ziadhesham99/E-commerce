import { Link, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import { makeApiCall } from '../../makeApiCall.tsx';

export default function CountryControl() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = e => {
    e.preventDefault();
    setIsLoading(true);
    const data = {
      name: name,
      password: password,
    };
    console.log(data);
    makeApiCall({
      method: 'POST',
      url: '/countries',
      auth: true,
      data,
    })
      .then(() => navigate('/adminPanel/others/country'))
      .finally(() => setIsLoading(false));
  };
  return (
    <div className={'p-1'}>
      <Link
        className="bg-l-btn hover:bg-l-btnHover rounded-md p-2 dark:bg-d-btn dark:hover:bg-d-btnHover"
        to={`/adminPanel/country`}
      >
        Back
      </Link>
      <div className={'flex justify-center'}>
        <form
          onSubmit={handleSubmit}
          className="w-2/3 grid text-l-secondary dark:text-d-secondary"
        >
          <label
            htmlFor="name"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            className="w-full px-4 py-2 my-1 border rounded-md focus:outline-none bg-l-sbg dark:bg-d-sbg"
            placeholder="Enter The Code"
          />
          <label
            htmlFor="password"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            Password
          </label>
          <input
            type="text"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full px-4 py-2 my-1 border rounded-md focus:outline-none bg-l-sbg dark:bg-d-sbg"
            placeholder="Enter The password"
          />

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none"
          >
            {isLoading ? 'Adding...' : 'Add Country'}
          </button>
        </form>
      </div>
    </div>
  );
}
