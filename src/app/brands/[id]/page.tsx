/* eslint-disable react/jsx-key */
/* eslint-disable @next/next/no-img-element */
import { getSpecificBrand } from "_/api/services/route.services";
import { Button } from "_/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { FaRegHeart } from "react-icons/fa";

export default async function BrandDetails({params} : {params: Promise<{id: string}>}) {
  
  const id = (await params).id ;
    
  const BrandDetails = await getSpecificBrand(id);
  return (
   <div className="max-w-6xl mx-auto p-4 md:p-8">
  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
    
    <div className="col-span-1 md:col-span-5 flex flex-col gap-4">
      <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden flex items-center justify-center p-8 border border-gray-100 shadow-inner group">
        <img 
          src={BrandDetails?.image} 
          alt={BrandDetails?.name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
      </div>

    <div className="col-span-1 md:col-span-7 flex flex-col justify-center space-y-5">
      
      <div className="flex items-center gap-2">
        <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {BrandDetails?.name || "Category"}
        </span>
        <span className="text-gray-400 text-sm font-medium">
          Slug: <b className="text-gray-600">{BrandDetails?.slug}</b>
        </span>
      </div>

      <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
        {BrandDetails?.name}
      </h1>

     
      <div className="flex items-center gap-2">
        <span className="text-gray-500">Brand: </span>
        <span className="font-semibold text-gray-800">{BrandDetails?.name}</span>
      </div>

      
      <div className="flex gap-4 pt-6">
        <Button className="flex-1 bg-green-600 text-white font-bold py-4 rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-100 flex items-center justify-center gap-2">
          <ShoppingCart size={20} />
          Add to Cart
        </Button>
        <Button className="p-4 border border-gray-200 rounded-xl hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-all text-gray-400">
          <FaRegHeart size={24} />
        </Button>
      </div>

    </div>
  </div>
</div>
  </div>)}
