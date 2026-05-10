'use client';
import { FaPhoneAlt, FaTruck } from "react-icons/fa";
import { GiPresent } from "react-icons/gi";
import { MdOutlineEmail } from "react-icons/md";
import Link from "next/link";
import { Separator } from "_/components/ui/separator";
import { RxPerson } from "react-icons/rx";
import { IoPersonAdd } from "react-icons/io5";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Header() {

  const router =  useRouter();

  async function handleLogout(){
    await signOut({redirect: false});
      router.push('/');
  }


  const session = useSession();
  const userName = session.data?.user?.name;
  const isAuthenticated = session.status === "authenticated";
  



  return (
     <div className=" hidden lg:flex justify-between ms-10 me-10 ">
          <div className="flex gap-2 flex-row">
            <div className="flex   items-center justify-center text-gray-600 hover:text-green-600 gap-1">
              <FaTruck /> Free Shipping on Orders 500 EGP
            </div>
            <div className="flex items-center justify-center text-gray-600 hover:text-green-600 gap-1">
              <GiPresent /> New Arrivals Daily
            </div>
          </div>

          <div className="flex gap-2 flex-row items-center justify-center">
            <div className="flex items-center justify-center gap-2">
              <div className="flex   items-center justify-center text-gray-600 hover:text-green-600 gap-1">
                <FaPhoneAlt /> +1 (800) 123-4567
              </div>
              <div className="flex items-center justify-center text-gray-600 hover:text-green-600 gap-1">
                <MdOutlineEmail /> support@freshcart.com
              </div>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Separator orientation="vertical" className="hidden lg:block" />
             { isAuthenticated ? 
             <>
             <Link
                href="/profile"
                className=" flex items-center justify-center text-gray-600 hover:text-green-600"
              >
                <RxPerson className="me-2" />
                {userName}
              </Link>
              <span onClick={handleLogout} className="cursor-pointer  text-gray-600 hover:text-red-600 "> Logout </span>
             </>: <>
             <Link
                href="/login"
                className=" flex items-center justify-center text-gray-600 hover:text-green-600"
              >
                <RxPerson className="me-2" />
                Sign In
              </Link>
              <Link
                href="/register"
                className=" flex items-center justify-center text-gray-600 hover:text-green-600"
              >
                <IoPersonAdd /> Sign Up
              </Link>
              </>}
            </div>
          </div>
        </div>
  )
}
