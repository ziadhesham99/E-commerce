import { useState, useEffect, useRef } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export default function FocusCarousel() {
  const images = [
    { src: "https://www.cronyxdigital.com/hubfs/Blog%20Images/Cronyx%20blog%20post%20images%20-%202.png", id: 0 },
    { src: "https://picsum.photos/seed/picsum/200/300", id: 1 },
    { src: "https://picsum.photos/200/300?grayscale", id: 2 },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<number | null>(null); // To track the start position of the touch

  // Slideshow interval logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 8000);

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [images.length]);

  // Manual slide navigation
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  // Handle touch start event to track the initial touch position
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.touches[0].clientX;
  };

  // Handle touch move event to calculate the swipe distance
  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartRef.current !== null) {
      const touchEnd = e.touches[0].clientX;
      const moveDistance = touchStartRef.current - touchEnd;

      if (moveDistance > 50) {
        nextSlide(); // Swipe left to right (next slide)
        touchStartRef.current = null; // Reset the touch position after moving
      } else if (moveDistance < -50) {
        prevSlide(); // Swipe right to left (previous slide)
        touchStartRef.current = null; // Reset the touch position after moving
      }
    }
  };

  return (
    <div className="relative flex justify-center items-center overflow-hidden w-full h-[50vh] sm:h-[60vh] md:h-[60vh] lg:h-[80vh] "
         onTouchStart={handleTouchStart}
         onTouchMove={handleTouchMove}
    >
      <BsArrowLeftCircleFill
        onClick={prevSlide}
        className="absolute w-[2rem] h-[2rem] hover:cursor-pointer left-1 z-20"
      />
      <div
        ref={sliderRef}
        className="relative w-full h-full flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {images.map((image) => (
          <img
            key={image.id}
            src={image.src}
            alt={`Slide ${image.id}`}
            className="w-full h-full object-fill flex-shrink-0"
          />
        ))}
      </div>

      {/* Right Navigation Button */}
      <BsArrowRightCircleFill
        onClick={nextSlide}
        className="absolute w-[2rem] h-[2rem] hover:cursor-pointer right-1 z-20"
      />
    </div>
  );
}
