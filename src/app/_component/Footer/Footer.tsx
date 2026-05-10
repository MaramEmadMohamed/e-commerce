"use client";

import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-12">

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-12">

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* BRAND */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="logo" width={32} height={32} />
              <h2 className="text-xl font-bold text-gray-800">FreshCart</h2>
            </div>

            <p className="text-gray-500 text-sm leading-6">
              Your trusted online store for fresh products, groceries, and daily essentials delivered fast to your door.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-gray-800 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><Link className="hover:text-green-600" href="/">Home</Link></li>
              <li><Link className="hover:text-green-600" href="/shop">Shop</Link></li>
              <li><Link className="hover:text-green-600" href="/allCategories">Categories</Link></li>
              <li><Link className="hover:text-green-600" href="/brands">Brands</Link></li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h3 className="text-gray-800 font-semibold mb-4">Support</h3>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><Link className="hover:text-green-600" href="/contact">Contact Us</Link></li>
              <li><Link className="hover:text-green-600" href="/faq">FAQ</Link></li>
              <li><Link className="hover:text-green-600" href="/privacy">Privacy Policy</Link></li>
              <li><Link className="hover:text-green-600" href="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div className="space-y-4">
            <h3 className="text-gray-800 font-semibold">Follow Us</h3>

            <div className="flex gap-4 text-xl text-gray-600">
              <Link href="#" className="hover:text-green-600 transition">
                <FaFacebook />
              </Link>
              <Link href="#" className="hover:text-green-600 transition">
                <FaInstagram />
              </Link>
              <Link href="#" className="hover:text-green-600 transition">
                <FaTwitter />
              </Link>
              <Link href="#" className="hover:text-green-600 transition">
                <FaYoutube />
              </Link>
            </div>

            <p className="text-sm text-gray-500">
              Stay connected with us on social media
            </p>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t mt-10 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} <span className="text-green-600 font-medium">FreshCart</span>. All rights reserved.
        </div>

      </div>

    </footer>
  );
}
