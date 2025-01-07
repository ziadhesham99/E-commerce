import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

export default function FocusCarousel() {
  const images = [
    {
      id: 0,
      large: "https://i.postimg.cc/jjTg8pJ6/Test-Back-Ground-1440-X-300.avif",
      small: "https://i.postimg.cc/9QhKSR6q/Test-Back-Ground-706-X-320.avif",
    },
    {
      id: 1,
      large: "https://i.postimg.cc/jjTg8pJ6/Test-Back-Ground-1440-X-300.avif",
      small: "https://i.postimg.cc/9QhKSR6q/Test-Back-Ground-706-X-320.avif",
    },
    {
      id: 2,
      large: "https://i.postimg.cc/jjTg8pJ6/Test-Back-Ground-1440-X-300.avif",
      small: "https://i.postimg.cc/9QhKSR6q/Test-Back-Ground-706-X-320.avif",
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
