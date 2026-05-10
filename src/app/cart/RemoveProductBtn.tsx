'use client';
import { Button } from "_/components/ui/button";
import { HiOutlineTrash } from "react-icons/hi";
import { removeProductFromCart } from "./Cart.actions";
import { toast } from "sonner";
import { CartContextType, useCart } from "../_context/cartContext";

export default function RemoveProductBtn({id} : {id:string}) {
  const {updateNumOfCartItems} = ( useCart() as CartContextType);

  async  function handleRemoveProduct(){

     const res =  await removeProductFromCart(id);
     if(res == null){

        toast.error('Something Went Wrong!!!!',{ position:'top-center'})
     }
     else{

        updateNumOfCartItems(res);
         toast.success('Product Removed From Cart',{ position:'top-center'});

     }
    }


  return (
    
      <Button
      onClick={handleRemoveProduct}
        variant="ghost"
        size="icon"
        className="text-slate-300 hover:text-red-500 transition-colors"
      >
        <HiOutlineTrash size={22} />
      </Button>
   
  );
}
