"use client";

import  React  from "react";
import Link from "next/link";
import { RxPerson, RxHamburgerMenu } from "react-icons/rx";
import { IoIosSearch, IoMdClose } from "react-icons/io";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "_/components/ui/navigation-menu";
import { Separator } from "_/components/ui/separator";
import Image from "next/image";
import { Button } from "_/components/ui/button";
import { Input } from "_/components/ui/input";
import { signOut, useSession } from "next-auth/react";
import { FaShoppingCart } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { CartContextType, useCart } from "_/app/_context/cartContext";

const hovStyleMobile =
  "flex items-center p-3 hover:bg-green-50 rounded-lg text-gray-700 hover:text-green-600 transition-all font-medium";

export default function NavigationMenuDemo() {
  const [open, setOpen] = React.useState(false);

  

  const router =  useRouter();
  
    async function handleLogout(){
      await signOut({redirect: false});
        router.push('/');
    }
  

  const session = useSession();
  const userName = session.data?.user?.name;
  const isAuthenticated = session.status === "authenticated";
  const initials = userName
    ? userName
        .split(" ")
        .slice(0, 2)
        .map((name) => name[0])
        .join("")
        .toUpperCase()
    : "??";

       const {numOfCartItems} =(useCart() as CartContextType);
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      {/* Main Container */}
      <div className="max-w-360 mx-auto px-4 lg:px-10 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/logo.png"
            alt="logo"
            width={28}
            height={28}
            style={{ height: "auto", width: "auto" }} 
          />
          <h6 className="text-xl lg:text-2xl font-bold text-gray-900">
            FreshCart
          </h6>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/"
                    className="px-3 py-2 font-medium text-gray-600 hover:text-green-600"
                  >
                    Home
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/categories"
                    className="px-3 py-2 font-medium text-gray-600 hover:text-green-600"
                  >
                    Categories
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/brands"
                    className="px-3 py-2 font-medium text-gray-600 hover:text-green-600"
                  >
                    Brands
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Search Bar */}
          <div className="relative max-w-xs ml-4">
            <Input
              placeholder="Search..."
              className="pl-9 pr-4 rounded-full bg-gray-50 border-none focus:ring-2 focus:ring-green-500 w-48 focus:w-64 transition-all"
            />
            <IoIosSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Icons & Actions */}
        <div className="flex items-center gap-3">
          { isAuthenticated ? <Link
            href="/cart"
            className="p-2 text-gray-600 hover:text-green-600 transition-colors relative"
          >
            <FaShoppingCart size={20} />
            <span className="absolute top-1 right-1 bg-green-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {numOfCartItems}
            </span>
          </Link>:
          <Link
            href="/cart"
            className="p-2 text-gray-600 hover:text-green-600 transition-colors relative"
          >
            <FaShoppingCart size={20} />
            <span className="absolute top-1 right-1 bg-green-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </Link>  }

          <Separator
            orientation="vertical"
            className="hidden lg:block h-6 mx-2"
          />

          {/* Sign In Button */}
          {isAuthenticated ? (
            <Link
              href="/profile"
              className="hidden lg:flex items-center gap-3 px-3 py-1.5 rounded-full 
             bg-green-50 border border-green-200 hover:bg-green-100 
             transition-all duration-200 group"
            >
              <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold shadow-sm group-hover:scale-110 transition-transform">
                {initials}
              </div>

              <span className="text-green-800 font-medium text-sm pr-1">
                {userName}
              </span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden lg:flex bg-green-600 px-5 py-2 rounded-full text-white font-medium hover:bg-green-700 transition-shadow shadow-md shadow-green-100 items-center gap-2"
            >
              <RxPerson />
              Sign in
            </Link>
          )}

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(!open)}
            className="lg:hidden text-2xl text-green-600 hover:bg-green-50"
          >
            {open ? <IoMdClose /> : <RxHamburgerMenu />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {open && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white border-t p-5 shadow-xl animate-in fade-in slide-in-from-top-5">
          <div className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className={hovStyleMobile}
            >
              Home
            </Link>
            <Link
              href="/categories"
              onClick={() => setOpen(false)}
              className={hovStyleMobile}
            >
              {" "}
              Categories
            </Link>
            <Link
              href="/brands"
              onClick={() => setOpen(false)}
              className={hovStyleMobile}
            >
              Brands
            </Link>

            <div className="my-4 border-t pt-4 space-y-3">
              <Link
                href="/cart"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-green-600 font-medium"
              >
                <FaShoppingCart /> My Cart
              </Link>
            </div>

            {isAuthenticated ? (
              <div className="flex gap-3 pt-2">
                <Link
                  href="/profile"
                  onClick={() => setOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 bg-green-50 text-green-700 py-3 rounded-lg font-bold border border-green-200 hover:bg-green-100 transition-colors"
                >
                  <span className="flex items-center justify-center w-7 h-7 bg-green-600 text-white text-xs rounded-full">
                    {initials}
                  </span>
                  Profile
                </Link>

                <button
                 onClick={handleLogout}
                  
                  className="flex-1 border border-red-200 text-red-600 text-center py-3 rounded-lg font-bold hover:bg-red-50 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-3 pt-2">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 bg-green-600 text-white text-center py-3 rounded-lg font-bold"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="flex-1 border border-green-600 text-green-600 text-center py-3 rounded-lg font-bold"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
