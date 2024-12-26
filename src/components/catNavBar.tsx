//import { useState } from 'react';

const categories = [
  'Electronics',
  'Fashion',
  'Home & Kitchen',
  'Books',
  'Beauty & Health',
  'Sports & Outdoors',
  'Toys & Games',
  'Groceries',
];

const CategoryNavbar = () => {
  //const [activeCategory, setActiveCategory] = useState<string>('');
  return (
    <nav
      className={`flex md:p-1 gap-2 overflow-x-scroll p-1  scrollbar-thin scrollbar-thumb-l-sbg scrollbar-track-l-pbg dark:scrollbar-thumb-d-sbg dark:scrollbar-track-d-pbg`}
    >
      {categories.map((e, i) => {
        return (
          <div
            key={i}
            className={`flex whitespace-nowrap bg-l-sbg h-9 px-2 md:my-1.5 lg:my-1 dark:bg-d-sbg rounded-lg md:px-2 md:py-1 justify-center items-center `}
          >
            {e}
          </div>
        );
      })}
    </nav>
  );
};

export default CategoryNavbar;
