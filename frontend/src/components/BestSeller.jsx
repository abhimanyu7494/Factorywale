import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Star } from "lucide-react";

const bestSellers = [
  {
    id: 1,
    image: "/b1.jpeg",
    name: "Premium Casual Shirt",
    price: "₹899",
    rating: "4.8",
  },
  {
    id: 2,
    image: "/b2.jpeg",
    name: "Classic Denim Jeans",
    price: "₹1,299",
    rating: "4.9",
  },
  {
    id: 3,
    image: "/b3.jpeg",
    name: "Essential Cotton T-Shirt",
    price: "₹599",
    rating: "4.7",
  },
  {
    id: 4,
    image: "/b4.jpeg",
    name: "Modern Fit Shirt",
    price: "₹999",
    rating: "4.8",
  },
  {
    id: 5,
    image: "/b5.jpeg",
    name: "Premium Denim",
    price: "₹1,499",
    rating: "4.9",
  },
  {
    id: 6,
    image: "/b6.jpeg",
    name: "Everyday Comfort Tee",
    price: "₹649",
    rating: "4.8",
  },
];

const BestSeller = () => {
  return (
    <section className="my-10 sm:my-14">
      
      {/* Heading */}
      <div className="mb-6 px-4 text-center sm:mb-8">
        
        <div className="flex items-center justify-center gap-2">
          <span className="h-px w-8 bg-gray-300" />

          <span className="text-xs font-medium tracking-[0.2em] text-gray-500">
            CUSTOMER FAVORITES
          </span>

          <span className="h-px w-8 bg-gray-300" />
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          BEST{" "}
          <span className="font-normal text-gray-500">
            SELLERS
          </span>
        </h2>

        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-gray-500 sm:text-sm">
          Our most-loved styles, chosen again and again by our customers.
        </p>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 px-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6 lg:px-0">
        {bestSellers.map((item) => (
          <Link
            key={item.id}
            to="/collection"
            className="group relative"
          >
            
            {/* Image */}
            <div className="relative overflow-hidden rounded-xl bg-gray-100">
              
              <img
                src={item.image}
                alt={item.name}
                className="
                  aspect-[3/4]
                  w-full
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                "
              />

              {/* Bestseller Badge */}
              <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[9px] font-semibold text-gray-900 shadow-sm backdrop-blur-sm">
                <Star
                  size={10}
                  fill="currentColor"
                  className="text-yellow-500"
                />
                BEST SELLER
              </div>

              {/* Arrow */}
              <div
                className="
                  absolute
                  bottom-2
                  right-2
                  flex
                  h-8
                  w-8
                  translate-y-2
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  text-gray-900
                  opacity-0
                  shadow-md
                  transition-all
                  duration-300
                  group-hover:translate-y-0
                  group-hover:opacity-100
                "
              >
                <ArrowUpRight size={16} />
              </div>
            </div>

            {/* Product Info */}
            <div className="mt-3">
              <h3 className="truncate text-sm font-medium text-gray-800">
                {item.name}
              </h3>

              <div className="mt-1 flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-900">
                  {item.price}
                </p>

                <div className="flex items-center gap-1 text-[11px] text-gray-500">
                  <Star
                    size={11}
                    fill="currentColor"
                    className="text-yellow-500"
                  />
                  {item.rating}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* View All */}
      <div className="mt-8 flex justify-center">
        <Link
          to="/collection"
          className="
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-gray-900
            px-6
            py-2.5
            text-sm
            font-semibold
            text-gray-900
            transition
            hover:bg-gray-900
            hover:text-white
          "
        >
          View All Products
          <ArrowUpRight size={16} />
        </Link>
      </div>

    </section>
  );
};

export default BestSeller;