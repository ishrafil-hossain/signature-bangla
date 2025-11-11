/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Bookmark, MenuIcon, XIcon } from "lucide-react";
import { usePathname } from "next/navigation";
// import UserMenu from "./UserMenu";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Tenders", path: "/tenders" },
  { name: "Contracts", path: "/contracts" },
];

const Nav = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // active route checking
  const IsActiveRoute = (path: string) => {
    if (path === "/" && pathname !== "/") {
      return false;
    }
    return pathname.startsWith(path);
  };

  return (
    <header className="border-b">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo and name */}
          <div className="flex items-center gap-2.5">
            <Link href="/" className="flex items-center gap-2">
              <img src="/logo.jpg" alt="Flyte Tender Logo" className="w-[36px] h-[36px]" />
            </Link>
            <h2>Autonomo</h2>
          </div>

          {/* Desktop Navigation & button */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item, index: number) => (
              <Link
                key={index}
                href={item.path}
                className={`${
                  IsActiveRoute(item?.path) ? "text-primary font-bold" : "text-black font-medium"
                } text-base hover:text-primary`}
              >
                {item.name}
              </Link>
            ))}

            {/* buttons */}
            <div className="hidden lg:flex items-center gap-6">
              <Link
                href="/wish-list"
                className="px-2 py-[5px] flex items-center gap-1 border border-primary hover:bg-primary hover:text-white rounded-md"
              >
                <Bookmark size={16} /> Favourites
              </Link>
              <Button size="sm" className="py-2 bg-primary hover:bg-primaryHover text-white">
                Subscribe
              </Button>

              <Link href="/login">
                <Button
                  variant="outline"
                  size="sm"
                  className="px-5 py-2 bg-[#F0F8FF] hover:bg-primary hover:text-white"
                >
                  Login
                </Button>
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Icon */}
          <button
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-md focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`pt-1 lg:hidden fixed top-0 right-0 w-full h-full bg-primary shadow-md transform transition-transform duration-500 ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* close button with logo */}
          <div className="px-4 flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <img src="/logo_white.png" alt="Flyte Tender Logo" className="w-[120px] h-auto" />
            </Link>

            <Button onClick={closeMobileMenu} className="text-white p-2 border rounded-full">
              <XIcon className="w-6 h-6" />
            </Button>
          </div>

          {/* nav item with button */}
          <nav className="mt-5 flex flex-col">
            {/* login & create button */}
            <div className="px-4 flex flex-col gap-4 py-4">
              <Link
                href="/login"
                className="py-2.5 w-full hover:bg-primary text-white text-center border rounded-none"
                onClick={closeMobileMenu}
              >
                Login
              </Link>
              <Link
                href="/login"
                className="py-2.5 w-full bg-white hover:bg-primary text-black hover:text-white text-center border rounded-none"
                onClick={closeMobileMenu}
              >
                Create Account
              </Link>
            </div>

            <div className="flex flex-col">
              {navItems.map((item, index: number) => (
                <Link
                  key={index}
                  href={item.path}
                  onClick={closeMobileMenu} // Close menu on item click
                  className={`${
                    IsActiveRoute(item?.path) ? "text-white font-bold" : "text-gray-300"
                  } px-4 py-2.5 text-sm border-b border-[#314a7c]`}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href=""
                onClick={closeMobileMenu}
                className={`${
                  pathname === "favorite" ? "text-white font-bold" : "text-gray-300"
                } px-4 py-2.5 text-sm border-b border-[#314a7c]`}
              >
                Favorite
              </Link>
              <Link
                href=""
                onClick={closeMobileMenu}
                className={`${
                  pathname === "subscribe" ? "text-white font-bold" : "text-gray-300"
                } px-4 py-2.5 text-sm border-b border-[#314a7c]`}
              >
                Subscribe
              </Link>
              <Link
                href=""
                onClick={closeMobileMenu}
                className={`${
                  pathname === "join-flyte-tender" ? "text-white font-bold" : "text-gray-300"
                } px-4 py-2.5 text-sm border-b border-[#314a7c]`}
              >
                Join FlyteTender
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Nav;
