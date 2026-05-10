'use client';

import { CartResponse } from "_/api/types";
import { createContext, ReactNode, useContext, useState } from "react"
export interface CartContextType{
    numOfCartItems : number ;
    updateNumOfCartItems: (num:number) => void;
}
 export const CartContext =  createContext<CartContextType>({numOfCartItems: 0 ,updateNumOfCartItems(){}});
export default function CartContextProvider({children , res} : {children :ReactNode; res: CartResponse| Error | undefined}) {


    const [numOfCartItems, setNumOfCartItems] = useState(()=>{
        return res === undefined ? 0:( res as CartResponse ).products.length
    });

    function updateNumOfCartItems(num :number){
        setNumOfCartItems(num)
    }

  return (
    <CartContext.Provider value={{numOfCartItems , updateNumOfCartItems}}>
        {children}
    </CartContext.Provider>
  )
}


export function useCart(){
    const res =  useContext(CartContext)
    
    if(!res){
        return new Error("can't use cart context outside it's context" )
    }
    return res;
}




















































