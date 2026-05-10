/* eslint-disable @next/next/no-img-element */
import React from 'react'
import { CardDetailsProps } from '../card/cardDtails';

export default function CardBrand({brand}: CardDetailsProps) {
   return (
  <div className="group bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-green-100/50 transition-all duration-500 relative flex flex-col p-3">
  
  
  

  <div className="aspect-square bg-gray-50 relative overflow-hidden rounded-2xl">
    <img
      src={brand?.image} 
      alt={brand?.name}  
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
    />

    <div className="absolute bottom-4 left-4">
      <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-purple-700 uppercase tracking-widest shadow-sm border border-green-50">
        {brand?.slug}
      </span>
    </div>
  </div>

  <div className="pt-4 pb-2 px-1">
    <h3 className="font-bold text-gray-800 text-lg group-hover:text-purple-600 transition-colors line-clamp-1">
      {brand?.name}
    </h3>

    {/* <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-tighter">
      Ref: {brand._id} 
    </p> */}

    
  </div>
</div>

  );
}
