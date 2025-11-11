/* eslint-disable @next/next/no-img-element */
import { Button } from '@/components/ui/button'; // Adjust path as needed
import { Search, Heart, User, AppWindow } from 'lucide-react';
import { Input } from '../ui/input';
import Image from 'next/image';

const TopHeader = () => {
  const buttonTextColor = 'text-teal-700';
  return (
    <nav 
      className={`flex items-center justify-between w-full px-40 py-2 bg-primary`}
      aria-label="Main navigation"
    >
      <div className="flex items-center">
        <Image
          src="/header-logo.png"
          alt="Signature Bangla Logo"
          className="object-cover"
          width={170}
          height={46}
        />
      </div>

      {/* Search Bar */}
      <div className="relative flex-grow max-w-lg mx-8">
        <Input
          type="search"
          placeholder="Search for item"
          className="w-full pr-12 rounded-full h- text-base text-white focus-visible:ring-white placeholder:text-white" 
          aria-label="Search for items"
        />
        <Button
          type="submit"
          size="icon"
          variant="ghost"
          className="absolute top-1/2 right-2 -translate-y-1/2 text-white hover:text-gray-800"
          aria-label="Search"
        >
          <Search className="w-6 h-6" />
        </Button>
      </div>

      {/* Right Side Buttons */}
      <div className="flex items-center gap-3">
        {/* Wishlist Button */}
        <Button
          variant="default"
          size="icon"
          className="rounded-full bg-white hover:bg-gray-100"
          aria-label="Wishlist"
        >
          <Heart className={`w-6 h-6 ${buttonTextColor}`} />
        </Button>

        {/* Sign in / Sign up Button */}
        <Button
          variant="default"
          className={`px-[15px] py-3 rounded-full bg-white hover:bg-gray-100 ${buttonTextColor}`}
        >
          <User className={`w-5 h-5 text-[#7A7A7A]`} />
          <span className="font-semibold text-[#7A7A7A]">Sign in | Sign up</span>
        </Button>

        {/* Download App Button */}
        <Button
          variant="default"
          className={`px-[15px] py-3 rounded-full bg-white hover:bg-gray-100 ${buttonTextColor}`}
        >
          <AppWindow className={`w-5 h-5 ${buttonTextColor}`} />
          <span className="font-semibold text-secondary">Download App Now</span>
        </Button>
      </div>
    </nav>
  );
};

export default TopHeader;