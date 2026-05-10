'use server';

import { RegisterValuesType } from "./register.types";

export async function RegisterActions(data: RegisterValuesType){
    try{
       const res = await  fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup`, 
      {
        method:"POST",
        body: JSON.stringify(data),
        headers:{'Content-Type':'application/json'}
      });
     const finalRes  = await res.json();
     console.log("finalRes register",finalRes);
     return res.ok;
   } catch(err){
    console.log("error register",err)
   }
}