'use client'
import { CartContextType, useCart } from '_/app/_context/cartContext';
import { addProductToCart } from '_/app/cart/Cart.actions';
import { Button } from '_/components/ui/button'
import React, {  MouseEvent, ReactNode } from 'react'
import { toast } from 'sonner';

interface AddCartButtonProps{
  id : string,
  classNames? : string,
  children? : ReactNode
    
}
export default   function AddCartButton({id , classNames ='', children}: AddCartButtonProps) {

  const {updateNumOfCartItems} = (useCart() as CartContextType)
   async function handleClick(event :MouseEvent){
       event.preventDefault();

      const newItemsCount =  await addProductToCart(id);

      if(newItemsCount !== false){

        toast.success('Product Added To Cart!', { position:'top-center'});
        updateNumOfCartItems(newItemsCount);
      }else{
      toast.error('Something Went Wrong ', { position:'top-center'});

      }


    }
  return (
    <Button 
        onClick={handleClick} 
        aria-label="Add to cart"
        className={`${classNames},bg-gray-900 p-5 text-white rounded-xl hover:bg-green-600 hover:scale-110 active:scale-95 transition-all duration-300 shadow-md hover:shadow-green-200`}>
        
        {children}
      </Button>
  )
}
