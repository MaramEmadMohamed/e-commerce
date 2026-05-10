/* eslint-disable react/jsx-key */
/* eslint-disable @next/next/no-img-element */
import { getSpecificProduct } from "_/api/services/route.services";
import AddCartButton from "_/app/_component/AddCartButton/AddCartButton";
import { HiStar } from "react-icons/hi2"; 
import { IoCartOutline } from "react-icons/io5"; 

export default async function ProductDetails({params} : {params: Promise<{id: string}>}) {
  
  const id = (await params).id ;
    
  const productDetails = await getSpecificProduct(id);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        
        {/* Left Side: Images */}
        <div className="col-span-1 md:col-span-5 flex flex-col gap-4">
          <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden flex items-center justify-center p-8 border border-gray-100 shadow-inner group">
            <img 
              src={productDetails?.imageCover} 
              alt={productDetails?.title}
              className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-in-out"
            />
          </div>

          {productDetails?.images && productDetails.images.length > 0 && (
            <div className="flex flex-wrap gap-3 justify-center">
              {productDetails.images.map((img, index) => (
                <div 
                  key={index}
                  className="w-20 h-20 bg-white border-2 border-transparent hover:border-emerald-500 rounded-xl overflow-hidden cursor-pointer transition-all p-1 shadow-sm"
                >
                  <img 
                    src={img} 
                    alt={`${productDetails?.title} view ${index}`} 
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Details */}
        <div className="col-span-1 md:col-span-7 flex flex-col justify-center space-y-5">
          
          {/* Category & Brand */}
          <div className="flex items-center gap-2">
            <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {productDetails?.category.name}
            </span>
            <span className="text-gray-400 text-sm font-medium">
              Brand: <b className="text-gray-900">{productDetails?.brand.name}</b>
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-4xl font-black text-gray-800 leading-tight">
            {productDetails?.title}
          </h1>

          {/* Rating & Reviews */}
          <div className="flex items-center gap-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <HiStar 
                  key={i} 
                  size={20} 
                  className={i < Math.round(productDetails?.ratingsAverage || 0) ? "text-yellow-400" : "text-gray-200"} 
                />
              ))}
            </div>
            <span className="text-sm font-bold text-gray-700">{productDetails?.ratingsAverage}</span>
            <span className="text-sm text-gray-400">({productDetails?.ratingsQuantity} reviews)</span>
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed text-sm md:text-base border-t border-b py-6 italic">
            {productDetails?.description || "High quality product with premium materials and modern design."}
          </p>

          {/* Price Section */}
          <div className="flex items-baseline gap-4">
            <span className="text-4xl font-black text-gray-900 tracking-tighter">
              {productDetails?.priceAfterDiscount || productDetails?.price} <small className="text-sm uppercase font-bold text-gray-400 ml-1">egp</small>
            </span>
            {productDetails?.priceAfterDiscount && (
              <span className="text-lg text-red-400 line-through decoration-red-400/30">
                {productDetails?.price}
              </span>
            )}
          </div>

          {/* Action Button */}
          <div className="flex gap-4 pt-4">
            <AddCartButton 
              id={productDetails?.id.toString() || ""} 
              classNames="flex-1 bg-emerald-600 text-white font-bold py-5 rounded-2xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 flex items-center justify-center gap-3 active:scale-[0.98]" 
            >
              <div className="flex items-center gap-2">
                <IoCartOutline size={24} />
                <span className="text-lg">Add to Cart</span>
              </div>
            </AddCartButton>
          </div>

        </div>
      </div>
    </div>
  )
}