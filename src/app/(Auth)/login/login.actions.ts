'use server';
import { getUserCart } from '_/api/services/route.services';
import { cookies } from "next/headers";
import { LoginValuesType } from "./login.types";

export async function LoginActions(data: LoginValuesType){
    try{
       const res = await  fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`, 
      {
        method:"POST",
        body: JSON.stringify(data),
        headers:{'Content-Type':'application/json'}
      });
     const finalRes  = await res.json();
     console.log("finalRes login",finalRes);
     if( res.ok){
      const cookie =  await cookies();

      cookie.set('tkn', finalRes.token,{
        httpOnly: true,
        maxAge: 60*60*24,
        sameSite: 'lax',
      

      })
      return true;
     }
     return false;

   } catch(err){
    console.log("error register",err)
   }
}


export async function getUserLoggedInCart(){
  return await getUserCart();
}