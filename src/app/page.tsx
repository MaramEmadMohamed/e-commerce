import Link from "next/link";
import { FaTruck, FaShieldAlt, FaHeadset } from "react-icons/fa";
import { HiOutlineArrowRight } from "react-icons/hi";
import { IoMdRefresh, IoMdPlanet } from "react-icons/io";
import { MdOutlineStars } from "react-icons/md";
import { IconType } from "react-icons"; 
import CardDetails from "./card/card";
import { getAllProducts } from "_/api/services/route.services";
import { ProductsType } from "_/api/types";



interface InfoBoxProps {
  Icon: IconType;
  title: string;
  desc: string;
  color: string;
}



export default async function HomePage() {
  const allProducts = await getAllProducts();

  return (
    <div className="max-w-360 mx-auto px-4 lg:px-6 space-y-16 mb-20">
      {/* Hero Section */}
      <header className="relative w-screen left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] bg-emerald-600 text-white py-12 overflow-hidden shadow-md">
        <div className="max-w-360 mx-auto px-4 lg:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs font-medium w-fit">
                <MdOutlineStars className="text-emerald-200" />
                <span>Premium Market Experience</span>
              </div>
              <h1 className="text-3xl lg:text-5xl font-black tracking-tight leading-tight">
                Your Daily Essentials, <br />
                <span className="text-emerald-200">All in One Place.</span>
              </h1>
              <p className="text-emerald-50 text-base lg:text-lg max-w-xl opacity-90 font-light">
                From fresh groceries and trendy fashion to premium electronics
                and self-care. Discover quality products curated for your modern
                lifestyle.{" "}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/categories"
                  className="bg-white text-emerald-700 px-8 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-all shadow-lg flex items-center gap-2"
                >
                  See Categories Now <HiOutlineArrowRight />
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 p-10 rounded-[50px] backdrop-blur-xl border border-white/20 shadow-2xl rotate-2">
                <IoMdPlanet size={100} className="text-white opacity-90" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Info Boxes Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
        <InfoBox
          Icon={FaTruck}
          title="Free Shipping"
          desc="Orders over 500 EGP"
          color="text-blue-500"
        />
        <InfoBox
          Icon={FaShieldAlt}
          title="Secure Payment"
          desc="100% secure"
          color="text-emerald-500"
        />
        <InfoBox
          Icon={IoMdRefresh}
          title="Easy Returns"
          desc="14-day policy"
          color="text-orange-500"
        />
        <InfoBox
          Icon={FaHeadset}
          title="24/7 Support"
          desc="Expert team"
          color="text-purple-500"
        />
      </div>

      {/* Featured Products */}
      <section className="space-y-10">
        <div className="flex items-center justify-between border-b pb-6">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-8 bg-emerald-600 rounded-full" />
            <h2 className="text-3xl font-black text-slate-900">
              Featured Products
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-emerald-600 font-bold flex items-center gap-1 hover:underline"
          >
            View All <HiOutlineArrowRight />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
          {allProducts?.map((item: ProductsType, ) => (
              <Link key={item.id} href={`/products/${item.id}`}>
                <CardDetails item={item} />
              </Link>
            ),
          )}
        </div>
      </section>
    </div>
  );
}

function InfoBox({ Icon, title, desc, color }: InfoBoxProps) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:shadow-md transition-all">
      <div className={`text-2xl ${color} bg-gray-50 p-3 rounded-xl`}>
        <Icon />
      </div>
      <div>
        <h4 className="font-bold text-gray-900 text-sm lg:text-base">
          {title}
        </h4>
        <p className="text-xs text-gray-500">{desc}</p>
      </div>
    </div>
  );
}
