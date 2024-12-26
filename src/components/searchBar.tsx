import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { FaTimes } from 'react-icons/fa';
const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isActive, setIsActive] = useState(false);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {


     e.preventDefault();
     console.log('Search Query:', searchQuery);




  };

  return (
    <div
      className={`flex items-center justify-between ml-auto relative  ${isActive?"md:min-w-96":""} `}
    >

      <form
        onSubmit={handleSearch}
        className={`w-full  bg-l-sbg dark:bg-d-sbg rounded-full  overflow-hidden flex items-center transition-all  ${isActive ? 'pl-4 pr-2' : 'pl-0 pr-0'}`}
      >

        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search for items..."
          className={`w-full bg-l-pbg dark:bg-d-pbg text-black dark:text-white px-2 py-1 md:py-2 focus:outline-none rounded-l-full transition-all ${isActive ? 'block' : 'hidden'}`}
        />

        {/* Search Button */}
        <button
          type="submit"
          className={`
           text-l md:text-2xl px-4 py-2 bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none rounded-r-full transition-all ${isActive ? 'block' : 'hidden'}
          `}
        >
          {isActive ? <FaSearch /> : <FaTimes />}
        </button>

        <button
          type="button"
          onClick={() => setIsActive(!isActive)}
          className={` text-2xl p-1.5 hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none rounded-full`}
        >
          {isActive ? <FaTimes /> : <FaSearch />}
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
