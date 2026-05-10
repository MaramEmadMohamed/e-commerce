'use client';


import { Button } from "_/components/ui/button";
import { HiMinus, HiPlus } from "react-icons/hi";
import { UpdateProductCounter } from "./Cart.actions";
import { toast } from "sonner";

export default function UpdateProductCountBtn({
  isIncrement = false,
  id,
  newCount
}: {
  isIncrement?: boolean;
  id : string,
  newCount : number
}) {

  async function handleUpdateCount(){
   const numOfCartItems =  await UpdateProductCounter(id , newCount);


   if(numOfCartItems){
      toast.success('Product Quantity Updated From Cart',{ position:'top-center'});
   }else{
      toast.error('Something Went Wrong!!!!',{ position:'top-center'})

   }

  }

  return (
    <Button
      onClick={handleUpdateCount}
      disabled={newCount <= 0}
      variant="ghost"
      size="icon"
      className="h-8 w-8 rounded-lg bg-white shadow-sm"
    >
      {isIncrement? <HiPlus size={14} /> : <HiMinus size={14} />}
    </Button>
  );
}
