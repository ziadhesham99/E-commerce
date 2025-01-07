import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

export default function FocusCarousel() {
  const images = [
    {
      id: 0,
      large: "https://f.nooncdn.com/mpcms/EN0003/assets/fef9926e-c8fe-4b27-9e98-aa273031eb98.png?format=avif",
      small: "https://f.nooncdn.com/mpcms/EN0003/assets/a9c5a3e8-71b3-473b-9563-18dec4993081.png?format=avif",
    },
    {
      id: 1,
      large: "https://f.nooncdn.com/mpcms/EN0003/assets/e17aa06d-6583-4c09-aab9-9d849d87da83.png?format=avif",
      small: "https://f.nooncdn.com/mpcms/EN0003/assets/a9c5a3e8-71b3-473b-9563-18dec4993081.png?format=avif",
    },
    {
      id: 2,
      large: "https://f.nooncdn.com/mpcms/EN0003/assets/8e4a8c8b-6d92-40d9-9f2f-369e013243d0.png?format=avif",
      small: "https://f.nooncdn.com/mpcms/EN0003/assets/a9c5a3e8-71b3-473b-9563-18dec4993081.png?format=avif",
    },
  ];

 return (
   <Carousel
     responsive={{
       superLargeDesktop: { breakpoint: { max: 4000, min: 1921 }, items: 1 },
       desktop: { breakpoint: { max: 1920, min: 1024 }, items: 1 },
       tablet: { breakpoint: { max: 1024, min: 640 }, items: 1 },
       mobile: { breakpoint: { max: 640, min: 0 }, items: 1 },
     }}
     autoPlay
     autoPlaySpeed={3000}
     infinite
     arrows
     className={`py-4 mt-5 w-11/12 sm:w-5/6 mx-auto h-auto z-10  md:aspect-w-24 md:aspect-h-5 `}
   >

       {images.map(image => (
           <picture key={image.id}>
             <source
               media="(max-width: 640px)"
               srcSet={image.small}
             />
             <img
               src={image.large}
               alt={`Slide ${image.id}`}
               className="object-cover w-full h-full rounded-lg"
             />
           </picture>
         ))}
   </Carousel>
 );
}
