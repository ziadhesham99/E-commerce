import { useState } from 'react';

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
  const [activeCategory, setActiveCategory] = useState<string>('');

  return (
    <nav className="bg-l-sbg dark:bg-d-sbg py-2 ">
      <div className="max-w-screen-xl mx-auto px-3">
        <div className="flex flex-wrap gap-4">
          <h2 className="text-l font-bold text-l-primary dark:text-d-primary mb-2">
            Categories :
          </h2>
          {categories.map((category, index) => (
            <div
              key={index}
              className={`bg-l-sbg dark:bg-d-sbg text-l-primary dark:text-d-primary border border-l-secondary dark:border-d-secondary rounded-md p-1 cursor-pointer hover:bg-l-btnHover dark:hover:bg-d-btnHover transition-all duration-300 ${
                activeCategory === category
                  ? 'border-l-btn dark:border-d-btn'
                  : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              <p className="text-center text-sm">{category}</p>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default CategoryNavbar;
