import React, { useState } from 'react';

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Search Query:', searchQuery);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center w-full max-w-4xl mx-auto bg-l-sbg dark:bg-d-sbg rounded-lg shadow-md overflow-hidden"
    >
      <input
        type="text"
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        placeholder="Search for items..."
        className="flex-grow px-4 py-2 bg-l-pbg dark:bg-d-pbg text-black dark:text-white focus:outline-none"
      />

      <button
        type="submit"
        className="px-4 py-2 bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
