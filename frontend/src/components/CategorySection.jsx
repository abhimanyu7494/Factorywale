import React, { useState } from "react";
import {
  Flame,
  Tag,
  Zap,
  Shirt,
  ShoppingBag,
  BadgeCheck,
  Sparkles,
  BriefcaseBusiness,
} from "lucide-react";

const categories = [
  {
    name: "Top Offers",
    icon: Flame,
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    name: "Offers",
    icon: Tag,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    name: "Today's Deal",
    icon: Zap,
    color: "text-yellow-500",
    bg: "bg-yellow-50",
  },
  {
    name: "Clothes",
    icon: Shirt,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    name: "Jeans",
    icon: BadgeCheck,
    color: "text-indigo-500",
    bg: "bg-indigo-50",
  },
  {
    name: "Bags",
    icon: ShoppingBag,
    color: "text-pink-500",
    bg: "bg-pink-50",
  },
  {
    name: "T-Shirt",
    icon: Sparkles,
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    name: "Shirt",
    icon: BriefcaseBusiness,
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
];

const CategorySection = () => {
  const [activeCategory, setActiveCategory] = useState("Top Offers");

  return (
    <section className="w-full bg-white py-4 sm:py-6">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-3 px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold tracking-tight text-gray-900 sm:text-2xl">
            Shop by Category
          </h2>

          <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
            Explore our latest collections
          </p>
        </div>

        {/* Mobile Horizontal Scroll */}
        <div
          className="
            flex
            gap-2.5
            overflow-x-auto
            px-4
            pb-2
            sm:gap-3
            sm:px-6
            lg:px-8
            scrollbar-none
            snap-x
            snap-mandatory
            overscroll-x-contain
          "
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.name;

            return (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`
                  flex
                  min-w-[104px]
                  shrink-0
                  snap-start
                  flex-col
                  items-center
                  justify-center
                  rounded-xl
                  border
                  px-3
                  py-3
                  active:scale-95
                  transition-all
                  duration-150
                  sm:min-w-[125px]
                  sm:rounded-2xl
                  sm:px-4
                  sm:py-4
                  ${
                    isActive
                      ? "border-gray-900 bg-gray-900 shadow-sm"
                      : "border-gray-100 bg-gray-50"
                  }
                `}
              >
                {/* Icon */}
                <div
                  className={`
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    sm:h-11
                    sm:w-11
                    ${
                      isActive
                        ? "bg-white/10"
                        : category.bg
                    }
                  `}
                >
                  <Icon
                    size={19}
                    strokeWidth={2}
                    className={
                      isActive
                        ? "text-white"
                        : category.color
                    }
                  />
                </div>

                {/* Category Name */}
                <span
                  className={`
                    mt-2
                    whitespace-nowrap
                    text-[11px]
                    font-semibold
                    sm:text-xs
                    ${
                      isActive
                        ? "text-white"
                        : "text-gray-700"
                    }
                  `}
                >
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default CategorySection;