import { MapPin, ArrowUpRight } from 'lucide-react';

const Nav = () => {
  
  // Approximated text color for "Track your order"
  const trackOrderTextColor = 'text-orange-500';

  return (
    <div 
      className={`px-40 py-3 bg-secondary flex items-center justify-between w-full`}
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
          <a
            href="#"
            className="py-2 px-6 bg-teal-500 text-white rounded-full font-semibold text-sm transition-colors"
          >
            Grocery
          </a>
          <a
            href="#"
            className="py-2 px-6 text-gray-700 hover:text-teal-600 font-semibold text-sm transition-colors"
          >
            Pharmacy
          </a>
          <a
            href="#"
            className="py-2 px-6 text-gray-700 hover:text-teal-600 font-semibold text-sm transition-colors"
          >
            Fashion
          </a>
          <a
            href="#"
            className="py-2 px-6 text-gray-700 hover:text-teal-600 font-semibold text-sm transition-colors"
          >
            Offer
          </a>
          <a
            href="#"
            className="py-2 px-6 text-gray-700 hover:text-teal-600 font-semibold text-sm transition-colors"
          >
            Flash Sale
          </a>
        </div>
      </nav>

      {/* Right Side: Track & Support */}
      <div className="flex items-center gap-6">
        <button
          className={`bg-white ${trackOrderTextColor} rounded-full py-2.5 px-6 font-bold shadow-sm hover:bg-gray-100 transition-colors`}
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
  );
};

export default Nav;