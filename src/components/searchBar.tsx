import { useEffect, useState } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { useIsLoggedIn } from '../store.tsx';
import { makeApiCall } from '../makeApiCall.tsx';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const isLoggedIn = useIsLoggedIn(state => state.isLoggedIn);
  const navigate = useNavigate();
  useEffect(() => {
    if (isLoggedIn) {
      fetchHistory();
    }
  }, [isLoggedIn]);

  const fetchHistory = () => {
    makeApiCall({
      method: 'GET',
      url: '/search/history',
      auth: true,
    }).then(res => {
      setSearchHistory(res.searchHistory);
    });
  };
  const handleDelete = (id?: string) => {
    makeApiCall({
      method: 'DELETE',
      url: id ? `/search/${id}` : '/search',
      auth: true,
    }).then(() => {
      fetchHistory();
    });
  };

  const handleSearch = async e => {
    e.preventDefault();
    await makeApiCall({
      method: 'GET',
      url: `/search?content=${searchQuery}`,
    }).then(() => {
      navigate(`/products?search=${searchQuery}&refresh=1`);
    });
    if (isLoggedIn) {
      await makeApiCall({
        method: 'PATCH',
        url: '/search',
        data: {
          content: searchQuery,
        },
        auth: true,
      }).then(() => {
        fetchHistory();
      });
    }
  };

  return (
    <div className={`relative ml-auto`}>
      {/* Search Bar */}
      <div className={`flex items-center ${isActive ? 'md:w-96' : 'w-auto'}`}>
        <form
          onSubmit={handleSearch}
          className={`bg-l-sbg dark:bg-d-sbg rounded-full flex items-center transition-all ${
            isActive ? 'pl-4 pr-2 w-full' : 'p-0'
          }`}
        >
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search for items..."
            className={`bg-l-pbg dark:bg-d-pbg rounded-l-md text-black dark:text-white px-2 py-2 focus:outline-none transition-all ${
              isActive ? 'w-full block' : 'hidden'
            }`}
          />

          <button
            type="submit"
            className={`text-l md:text-sxl px-4 py-2.5  bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none rounded-r-md transition-all ${
              isActive ? 'block' : 'hidden'
            }`}
          >
            <FaSearch />
          </button>

          <button
            type="button"
            onClick={() => setIsActive(!isActive)}
            className="text-2xl p-2 hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none rounded-full transition"
          >
            {isActive ? <FaTimes /> : <FaSearch />}
          </button>
        </form>
      </div>
      {isActive && (
        <div className="absolute overflow-y-scroll max-h-[350%] top-full left-0 w-full bg-l-sbg dark:bg-d-sbg rounded-b-md shadow-lg mt-1 z-10 scrollbar-thin scrollbar-thumb-l-pbg scrollbar-track-l-sbg dark:scrollbar-thumb-d-pbg dark:scrollbar-track-d-sbg">
          {searchHistory.map((history, i) => (
            <div
              key={i}
              className="flex justify-between relative p-2 hover:bg-l-btnHover dark:hover:bg-d-btnHover cursor-pointer"
            >
              <div className={`px-2 py-0.5`}>{history.content}</div>
              <button
                className={`hover:bg-l-sbg dark:hover:bg-d-sbg rounded-lg px-2 py-0.5`}
                onClick={() => handleDelete(history.id)}
              >
                x
              </button>
            </div>
          ))}
          <button
            className={`text-red-500 font-semibold  hover:bg-l-btnHover dark:hover:bg-d-btnHover flex p-2 justify-end w-full`}
            onClick={() => handleDelete()}
          >
            Clear History
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
