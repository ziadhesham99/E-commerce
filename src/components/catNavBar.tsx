import { useEffect, useState } from 'react';
import { makeApiCall } from '../makeApiCall.tsx';
import { Link } from 'react-router-dom';

const CategoryNavbar = () => {
  //const [activeCategory, setActiveCategory] = useState<string>('');
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    makeApiCall({
      method: 'GET',
      url: '/categories',
    }).then(res => {
      setCategories(res);
    });
  }, []);

  return (
    <nav
      className={`flex md:p-1 gap-2 overflow-x-scroll p-1  scrollbar-thin scrollbar-thumb-l-sbg scrollbar-track-l-pbg dark:scrollbar-thumb-d-sbg dark:scrollbar-track-d-pbg`}
    >
      {categories.map((e, i) => {
        return (
          <Link to={`/allProducts`}>
            <button
              key={i}
              className={`flex whitespace-nowrap bg-l-sbg h-9 px-2 md:my-1.5 lg:my-1 dark:bg-d-sbg rounded-lg md:px-2 md:py-1 justify-center items-center select-none transform transition-transform duration-300 hover:scale-105 hover:shadow-md`}
            >
              {e.name}
            </button>
          </Link>
        );
      })}
    </nav>
  );
};

export default CategoryNavbar;
