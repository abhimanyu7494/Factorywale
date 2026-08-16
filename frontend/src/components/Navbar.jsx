import React, { useContext, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  ChevronRight,
  LogOut,
  Package,
} from "lucide-react";

import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const location = useLocation();

  const {
    setShowSearch,
    getCartCount,
    navigate,
    token,
    setToken,
    setCartItems,
  } = useContext(ShopContext);

  const logout = () => {
    navigate("/login");
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    setProfileOpen(false);
  };

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "COLLECTION", path: "/collection" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">

          {/* LOGO */}
          <Link
            to="/"
            className="flex shrink-0 items-center"
          >
            <img
              src={assets.logo}
              alt="Logo"
              className="w-[60px] object-contain sm:w-[70px] lg:w-[100px]"
            />
          </Link>

          {/* DESKTOP MENU */}
          <nav className="hidden items-center gap-7 sm:flex lg:gap-9">
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="group relative py-2"
                >
                  <span
                    className={`text-[12px] font-semibold tracking-wide transition-colors lg:text-[13px] ${
                      isActive
                        ? "text-black"
                        : "text-gray-600 group-hover:text-black"
                    }`}
                  >
                    {item.name}
                  </span>

                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#F2A23C] transition-all duration-300 ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </NavLink>
              );
            })}
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3 sm:gap-4 lg:gap-5">

            {/* SEARCH */}
            <button
              onClick={() => setShowSearch(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-gray-100 active:scale-95"
              aria-label="Search"
            >
              <Search
                size={19}
                strokeWidth={1.8}
              />
            </button>

            {/* PROFILE */}
            <div className="relative">
              <button
                onClick={() => {
                  if (!token) {
                    navigate("/login");
                    return;
                  }

                  setProfileOpen((prev) => !prev);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-gray-100 active:scale-95"
                aria-label="Profile"
              >
                <UserRound
                  size={19}
                  strokeWidth={1.8}
                />
              </button>

              {/* PROFILE DROPDOWN */}
              {token && profileOpen && (
                <div className="absolute right-0 top-11 w-48 overflow-hidden rounded-xl border border-gray-100 bg-white p-2 shadow-xl shadow-black/10">

                  <button
                    onClick={() => {
                      navigate("/cart");
                      setProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-gray-700 transition hover:bg-gray-50 hover:text-black"
                  >
                    <UserRound size={16} />
                    My Profile
                  </button>

                  <button
                    onClick={() => {
                      navigate("/orders");
                      setProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-gray-700 transition hover:bg-gray-50 hover:text-black"
                  >
                    <Package size={16} />
                    Orders
                  </button>

                  <div className="my-1 border-t border-gray-100" />

                  <button
                    onClick={logout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-red-500 transition hover:bg-red-50"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* CART */}
            <Link
              to="/cart"
              className="relative flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-gray-100 active:scale-95"
              aria-label="Cart"
            >
              <ShoppingBag
                size={20}
                strokeWidth={1.8}
              />

              {getCartCount() > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[9px] font-semibold leading-none text-white">
                  {getCartCount()}
                </span>
              )}
            </Link>

            {/* MOBILE MENU */}
            <button
              onClick={() => setMenuVisible(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-gray-100 active:scale-95 sm:hidden"
              aria-label="Open menu"
            >
              <Menu
                size={21}
                strokeWidth={1.8}
              />
            </button>
          </div>
        </div>
      </header>

      {/* ================= MOBILE OVERLAY ================= */}
      {menuVisible && (
        <div
          onClick={() => setMenuVisible(false)}
          className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] sm:hidden"
        />
      )}

      {/* ================= MOBILE DRAWER ================= */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-[82%] max-w-[340px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out sm:hidden ${
          menuVisible
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex h-16 items-center justify-between border-b border-gray-100 px-5">
          <div>
            <p className="text-base font-bold text-gray-900">
              Menu
            </p>
            <p className="text-[11px] text-gray-400">
              Explore our store
            </p>
          </div>

          <button
            onClick={() => setMenuVisible(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 active:scale-95"
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        {/* Mobile Links */}
        <nav className="flex flex-col px-3 py-3">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuVisible(false)}
                className={`flex items-center justify-between rounded-xl px-4 py-4 text-sm font-semibold transition ${
                  isActive
                    ? "bg-gray-900 text-white"
                    : "text-gray-700 active:bg-gray-100"
                }`}
              >
                <span>{item.name}</span>

                <ChevronRight
                  size={17}
                  className={
                    isActive
                      ? "text-white"
                      : "text-gray-400"
                  }
                />
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="mt-auto border-t border-gray-100 p-5">
          <p className="text-center text-xs text-gray-400">
            Discover your style with us.
          </p>
        </div>
      </aside>
    </>
  );
};

export default Navbar;