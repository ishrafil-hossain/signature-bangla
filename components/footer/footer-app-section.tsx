/* eslint-disable @next/next/no-img-element */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import React from "react";

const FooterAppSection = () => {
  return (
    <div className="text-center lg:text-left">
      <h3 className="text-[#8FE2F0] text-base lg:text-xl font-medium">Get App</h3>
      <p className="mt-2 text-sm mb-4 leading-relaxed">
        Join Us as a Vendor, Download the App to Grow Your Business.
      </p>

      {/* Phone Input and Button */}
      <div className="mt-3.5 flex">
        <Input
          type="tel"
          placeholder="+880"
          className="rounded-r-none border-r-0 bg-white text-gray-900 placeholder:text-gray-500 h-11"
        />
        <Button className="rounded-l-none bg-[#FC6307] hover:bg-orange-700 text-white font-semibold px-6 h-11">
          Get Vendor App
        </Button>
      </div>

      {/* Google Play Button */}
      <Link
        href="https://play.google.com"
        target="_blank"
        className="mt-6 inline-block"
      >
        <img src="/playstore-logo.png" alt="google play store logo" />
      </Link>
    </div>
  );
};

export default FooterAppSection;
