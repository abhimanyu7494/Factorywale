import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    image: "/shirt.jpeg",
    title: "Shirts",
    subtitle: "Smart & Stylish",
    link: "/collection?category=Shirts",
  },
  {
    image: "/jeans.jpeg",
    title: "Jeans",
    subtitle: "Perfect Fit",
    link: "/collection?category=Jeans",
  },
  {
    image: "/tshirt.jpeg",
    title: "T-Shirts",
    subtitle: "Everyday Comfort",
    link: "/collection?category=T-Shirts",
  },
  {
    image: "/baggy.jpeg",
    title: "Bags",
    subtitle: "Carry in Style",
    link: "/collection?category=Bags",
  },
  {
    image: "/trouser.jpeg",
    title: "Clothes",
    subtitle: "Latest Trends",
    link: "/collection?category=Clothes",
  },
];

const LatestCollection = () => {
  return (
    <section className="my-10 sm:my-14">
      
      {/* Heading */}
      <div className="mb-6 px-4 text-center sm:mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          <span className="font-normal text-gray-500">
            EXPLORE
          </span>{" "}
          COLLECTIONS
        </h2>

        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-gray-500 sm:text-sm">
          Discover styles made for every mood, moment and occasion.
        </p>
      </div>

      {/* Collection Cards */}
      <div
        className="
          flex
          gap-3
          overflow-x-auto
          px-4
          pb-3
          scrollbar-none
          snap-x
          snap-mandatory
          overscroll-x-contain

          sm:grid
          sm:grid-cols-2
          sm:gap-4
          sm:overflow-visible

          lg:grid-cols-5
          lg:px-0
        "
      >
        {collections.map((item) => (
          <Link
            key={item.title}
            to={item.link}
            className="
              group
              relative
              min-w-[220px]
              shrink-0
              snap-start
              overflow-hidden
              rounded-2xl
              bg-gray-100

              sm:min-w-0
            "
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="
                h-[290px]
                w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105

                sm:h-[330px]
                lg:h-[380px]
              "
            />

            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Content */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              
              <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/70">
                {item.subtitle}
              </p>

              <div className="mt-1 flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  {item.title}
                </h3>

                <span
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    bg-white
                    text-black
                    transition-transform
                    duration-300
                    group-hover:rotate-45
                  "
                >
                  <ArrowUpRight size={18} />
                </span>
              </div>

            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default LatestCollection;