import Link from "next/link";
import { getAllCategories } from "_/api/services/route.services"; 
import CardCategories from "../cardCategories/page";
import { HiOutlineSquares2X2 } from "react-icons/hi2";
import { FiChevronRight } from "react-icons/fi";      

export default async function CategoriesPage() {
  
  const allCategories = await getAllCategories();

  return (
    <div className="min-h-screen bg-white">

      <header className="bg-emerald-600 text-white py-16 px-6 lg:px-12 w-full relative overflow-hidden">
        
        {/* Background Blur Decor */}
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <nav className="flex items-center gap-2 text-sm text-white/80 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <FiChevronRight size={14} /> 
            <span className="font-medium text-white">Categories</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="bg-white/20 p-5 rounded-3xl backdrop-blur-md border border-white/30 shadow-xl w-fit">
           
              <HiOutlineSquares2X2 size={40} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-black tracking-tight mb-3">
                Explore Categories
              </h1>
              <p className="text-white/90 text-lg max-w-md leading-relaxed">
                Browse through our wide variety of sections to find exactly what you need.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">All Departments</h2>
            <p className="text-gray-500 text-sm">Organized to help you shop faster and better.</p>
          </div>
          
          <div className="bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm text-sm font-medium">
            Available: <span className="text-emerald-600 font-bold">{allCategories?.length || 0}</span> Categories
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {allCategories?.map((item) => (
            <Link key={item._id} href={`/categories/${item._id}`}>
              <CardCategories category={item} />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}