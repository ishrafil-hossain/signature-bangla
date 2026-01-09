/* eslint-disable @next/next/no-img-element */
import { Facebook, Linkedin } from "lucide-react";
import Link from "next/link";
import React from "react";

const FooterBrandSection = () => {
  return (
    <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
      {/* Logo */}
      <img src="/footer-logo.png" alt="" />

      {/* Slogan */}
      <p className="text-sm leading-relaxed max-w-xs">
        we believe clothing should do more than just cover—it should express,
        empower, and endure.
      </p>

      {/* Social Media */}
      <div>
        <h3 className="text-[#8FE2F0] text-base font-medium">Follow Us</h3>
        <div className="mt-4 flex gap-3 justify-center lg:justify-start">
          <Link
            href="https://facebook.com"
            target="_blank"
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#0B5E6D] hover:bg-gray-100 transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5" />
          </Link>
          <Link
            href="https://twitter.com"
            target="_blank"
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#0B5E6D] hover:bg-gray-100 transition-colors"
            aria-label="X (Twitter)"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </Link>
          <Link
            href="https://linkedin.com"
            target="_blank"
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#0B5E6D] hover:bg-gray-100 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FooterBrandSection;
