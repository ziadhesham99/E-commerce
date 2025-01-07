// import { useState } from 'react';
//
// import { makeApiCall } from '../makeApiCall.tsx';
// import { useEffect } from 'react';


const CategoryNavbar = () => {
  //const [activeCategory, setActiveCategory] = useState<string>('');
 const cat =[
   {
     "name": "Taekwondo ",
     "_count": {
       "products": 0
     }
   },
   {
     "name": "Boxing",
     "_count": {
       "products": 0
     }
   },
   {
     "name": "Judo",
     "_count": {
       "products": 0
     }
   },
   {
     "name": "Jujutsu",
     "_count": {
       "products": 0
     }
   },
   {
     "name": "Aikido",
     "_count": {
       "products": 0
     }
   },
   {
     "name": "Karate",
     "_count": {
       "products": 0
     }
   },
   {
     "name": "Kickboxing",
     "_count": {
       "products": 0
     }
   },
   {
     "name": "Kung fu",
     "_count": {
       "products": 0
     }
   }
 ]
  //
  // const  [categories , setCategories] = useState([]);
  //
  // useEffect(() => {
  //   makeApiCall(
  //     {
  //       method: "GET",
  //       url: "/categories"
  //     }
  //   ).then((res) =>{setCategories(res)})
  //
  //
  // }, []);
  return (
    <nav
      className={`flex md:p-1 gap-2 overflow-x-scroll p-1  scrollbar-thin scrollbar-thumb-l-sbg scrollbar-track-l-pbg dark:scrollbar-thumb-d-sbg dark:scrollbar-track-d-pbg`}
    >
      {cat.map((e, i) => {
        return (
          <div
            key={i}
            className={`flex whitespace-nowrap bg-l-sbg h-9 px-2 md:my-1.5 lg:my-1 dark:bg-d-sbg rounded-lg md:px-2 md:py-1 justify-center items-center `}
          >
            {e.name}
          </div>
        );
      })}
    </nav>
  );
};

export default CategoryNavbar;
