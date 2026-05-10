/* eslint-disable @next/next/no-img-element */
"use client";

import { HiHeart, HiStar } from "react-icons/hi2"; 
import { FaPlus } from "react-icons/fa"; 
import { CardDetailsProps } from "./cardDtails";
import AddCartButton from "../_component/AddCartButton/AddCartButton";

export default function CardDetails({ item }: CardDetailsProps) {
  return (
    <div className="group bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-green-100/50 transition-all duration-500 relative">
      
      {/* Favorite Button */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 transition-all duration-300">
        <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md text-gray-400 hover:text-red-500 hover:scale-110 transition-all border border-gray-50/50">
          <HiHeart size={20} />
        </button>
      </div>

      {/* Image Section */}
      <div className="aspect-4/5 bg-gray-50 relative overflow-hidden">
        <img
          src={item?.imageCover || item?.images[0]}
          alt={item?.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        <div className="absolute bottom-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-green-700 uppercase tracking-widest shadow-sm border border-white/50">
            {item?.category?.name}
          </span>
        </div>
      </div>

      <div className="p-5">
        {/* Rating Section */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <HiStar
                key={i}
                size={14}
                className={`${
                  i < Math.round(item?.ratingsAverage || 0)
                    ? "text-yellow-400"
                    : "text-gray-200"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1 text-[11px] font-medium ml-1">
            <span className="text-gray-700">{item?.ratingsAverage}</span>
            <span className="text-gray-400 font-normal">
              ({item?.ratingsQuantity})
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-bold text-gray-800 text-lg group-hover:text-green-600 transition-colors line-clamp-1">
          {item?.title.split(" ", 2).join(" ")}
        </h3>

        {/* Description */}
        <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
          {item?.description}
        </p>

        {/* Brand */}
        <p className="text-[11px] text-gray-400 mt-2 uppercase tracking-wider font-semibold">
          {item?.brand?.name}
        </p>

        {/* Price & Action Section */}
        <div className="flex items-center justify-between mt-4">
          <div>
            <span className="text-[10px] text-gray-400 block font-bold uppercase mb-0.5 tracking-tight">Price</span>
            <div className="flex items-baseline gap-1.5">
              {item?.priceAfterDiscount ? (
                <>
                  <span className="text-xl font-black text-gray-900 tracking-tighter">
                    {item.priceAfterDiscount}
                  </span>
                  <span className="text-sm text-red-400 line-through decoration-red-500/50">
                    {item.price}
                  </span>
                </>
              ) : (
                <span className="text-xl font-black text-gray-900 tracking-tighter">{item?.price}</span>
              )}
              
              <span className="text-[10px] font-bold text-gray-500">
                EGP
              </span>
            </div>
          </div>

          {/* Add to Cart Button */}
          <AddCartButton id={item?.id?.toString() || ""}>
             <FaPlus size={16} />
          </AddCartButton>
        </div>
      </div>
    </div>
  );
}