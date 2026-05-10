import Link from "next/link";
import { getAllBrands } from "_/api/services/route.services";
import CardBrand from "../cardBrand/page";
import { HiOutlineArchiveBox } from "react-icons/hi2"; 
import { FiChevronRight } from "react-icons/fi";     

export default async function BrandPage() {
  const allBrands = await getAllBrands();

  return (
    <div className="min-h-screen bg-white">
      
      {/* Header Section */}
      <header className="bg-indigo-500 text-white py-16 px-6 lg:px-12 w-full relative overflow-hidden">
        
        {/* Background Blur Effect */}
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-sm text-white/80 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <FiChevronRight size={16} /> 
            <span className="font-medium text-white">Brand Collection</span>
          </nav>

          {/* Header Title and Icon */}
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="bg-white/20 p-5 rounded-3xl backdrop-blur-md border border-white/30 shadow-xl w-fit">
              
              <HiOutlineArchiveBox size={48} className="text-white" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-black tracking-tight mb-3">
                Elegant Brand Space
              </h1>
              <p className="text-white/90 text-lg max-w-md leading-relaxed">
                Discover our exclusive collection of lavender-inspired and
                premium products, curated just for you.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        
        {/* Section Title and Counter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Featured Brand Items
            </h2>
            <p className="text-gray-500 text-sm">
              Hand-picked items for your premium lifestyle.
            </p>
          </div>
          
          <div className="bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm text-sm font-medium">
            Showing{" "}
            <span className="text-indigo-500 font-bold">
              {allBrands?.length || 0}
            </span>{" "}
            Results
          </div>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {allBrands?.map((item) => (
            <Link key={item._id} href={`/brands/${item._id}`}>
              <CardBrand brand={item} />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}