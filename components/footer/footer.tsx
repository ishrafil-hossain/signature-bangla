import React from "react";
import Link from "next/link";
import FooterBrandSection from "./footer-brand-section";
import FooterAppSection from "./footer-app-section";

interface FooterLink {
  label: string;
  href: string;
}

// interface FooterSection {
//   title: string;
//   links: FooterLink[];
// }

const Footer: React.FC = () => {
  const supportLinks: FooterLink[] = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ];

  const categoryLinks: FooterLink[] = [
    { label: "Grocery", href: "/grocery" },
    { label: "Fashion", href: "/fashion" },
    { label: "Pharmacy", href: "/pharmacy" },
  ];

  return (
    <footer className="lg:mt-11 bg-[#0B5E6D] text-white">
      <div className="container mx-auto px-4 lg:px-20 py-10 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <FooterBrandSection />

          {/* Support Section */}
          <div className="text-center lg:text-left">
            <h3 className="text-[#8FE2F0] text-base lg:text-xl font-medium">Support</h3>
            <ul className="mt-4 space-y-2">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-[#8FE2F0] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Category Section */}
          <div className="text-center lg:text-left">
            <h3 className="text-[#8FE2F0] text-base lg:text-xl font-medium">Category</h3>
            <ul className="mt-4 space-y-2">
              {categoryLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-[#8FE2F0] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get App Section */}
          <FooterAppSection />
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm">© 2025 All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
