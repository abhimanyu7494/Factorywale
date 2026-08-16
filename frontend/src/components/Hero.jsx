import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { assets } from "../assets/assets";

const slides = [
  {
    image: assets.img1,
    tag: "LIMITED TIME OFFER",
    title: "Style That Speaks",
    highlight: "For You",
    description:
      "Discover premium fashion at prices you'll love.",
    offer: "Up to 50% OFF",
    date: "19 August – 2 September",
    button: "Shop Now",
  },
  {
    image: assets.img2,
    tag: "TODAY'S DEAL",
    title: "Upgrade Your",
    highlight: "Everyday Style",
    description:
      "Fresh looks. Better prices. Made for your everyday.",
    offer: "Flat 40% OFF",
    date: "Only for a limited time",
    button: "Explore Deals",
  },
  {
    image: assets.img3,
    tag: "NEW COLLECTION",
    title: "Your New Favorite",
    highlight: "Looks Are Here",
    description:
      "Explore our latest collection made for every occasion.",
    offer: "Starting from ₹499",
    date: "Shop the latest styles",
    button: "View Collection",
  },
  {
    image: assets.img4,
    tag: "FESTIVE EDIT",
    title: "Dress Up Your",
    highlight: "Moments",
    description:
      "Elegant styles for celebrations that matter.",
    offer: "Special Prices",
    date: "Limited festive collection",
    button: "Shop Festive",
  },
  {
    image: assets.img5,
    tag: "TRENDING NOW",
    title: "What's New",
    highlight: "Is Here",
    description:
      "Trending styles picked especially for you.",
    offer: "Don't Miss Out",
    date: "Shop before it's gone",
    button: "Shop Trends",
  },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const slide = slides[current];

  return (
    <section className="relative w-full overflow-hidden bg-black">
      <div className="relative h-[68vh] min-h-[500px] w-full sm:h-[75vh] lg:h-[85vh]">

        {/* Background */}
        <img
          key={slide.image}
          src={slide.image}
          alt={slide.title}
          className="absolute inset-0 h-full w-full object-cover animate-hero-image"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="w-full px-5 sm:px-10 lg:px-16">
            <div
              key={current}
              className="max-w-[92%] hero-content sm:max-w-xl lg:max-w-2xl"
            >

              {/* Tag */}
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 backdrop-blur-md sm:mb-5 sm:px-4 sm:py-2">
                <Sparkles
                  size={14}
                  className="text-yellow-300"
                />

                <span className="text-[10px] font-semibold tracking-[0.16em] text-white sm:text-xs">
                  {slide.tag}
                </span>
              </div>

              {/* Title */}
              <h1 className="prata-regular text-4xl leading-[1.08] text-white sm:text-5xl lg:text-7xl">
                {slide.title}
                <br />
                <span className="text-yellow-300">
                  {slide.highlight}
                </span>
              </h1>

              {/* Description */}
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base lg:text-lg">
                {slide.description}
              </p>

              {/* Offer */}
              <div className="mt-4 sm:mt-6">
                <p className="text-lg font-bold text-white sm:text-2xl">
                  {slide.offer}
                </p>

                <p className="mt-1 text-xs text-white/70 sm:text-sm">
                  {slide.date}
                </p>
              </div>

              {/* Button */}
              <Link
                to="/collection"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-gray-900 shadow-lg transition-all duration-300 hover:bg-yellow-300 hover:px-7 active:scale-95 sm:mt-7 sm:px-7 sm:py-3.5"
              >
                {slide.button}
                <span className="text-lg">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Previous */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition hover:bg-white/20 sm:left-5 sm:h-11 sm:w-11"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Next */}
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition hover:bg-white/20 sm:right-5 sm:h-11 sm:w-11"
        >
          <ChevronRight size={20} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === current
                  ? "w-8 bg-yellow-300"
                  : "w-1.5 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;