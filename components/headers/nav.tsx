import { MapPin, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const Nav = () => {
  return (
    <div className="bg-secondary hidden lg:block fixed top-[61px] left-0 w-full">
      <div
        className={`container py-3 flex items-center justify-between w-full`}
        aria-label="Secondary navigation"
      >
        {/* Left Side: Location */}
        <div className="flex">
          <button className="flex items-center gap-2 text-white font-medium hover:opacity-80 transition-opacity">
            <MapPin className="w-5 h-5" />
            <span>Comilla, Bangladesh</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        {/* Center: Navigation Links */}
        <nav className="flex-grow flex justify-center">
          <div className="flex items-center bg-white rounded-full shadow-sm p-1.5">
            <Link
              href="/"
              className="py-2 px-6 bg-primary text-white rounded-full font-semibold text-sm transition-colors"
            >
              Grocery
            </Link>
            <Link
              href="/"
              className="py-2 px-6 text-gray-700 hover:text-teal-600 font-semibold text-sm transition-colors"
            >
              Pharmacy
            </Link>
            <Link
              href="/"
              className="py-2 px-6 text-gray-700 hover:text-teal-600 font-semibold text-sm transition-colors"
            >
              Fashion
            </Link>
            <Link
              href="/"
              className="py-2 px-6 text-gray-700 hover:text-teal-600 font-semibold text-sm transition-colors"
            >
              Offer
            </Link>
            <Link
              href="/"
              className="py-2 px-6 text-gray-700 hover:text-teal-600 font-semibold text-sm transition-colors"
            >
              Flash Sale
            </Link>
          </div>
        </nav>

        {/* Right Side: Track & Support */}
        <div className="flex items-center gap-6">
          <button
            className={`bg-white text-[#FF7E2D] rounded-full py-2 px-3 font-medium shadow-sm hover:bg-gray-100 transition-colors`}
          >
            Track your order
          </button>
          <a
            href="#"
            className="text-white font-bold hover:opacity-80 transition-opacity"
          >
            Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default Nav;
