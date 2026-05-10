'use server'

import { revalidatePath } from "next/cache";
import { decodeAuthUserTkn } from "../utils";
import { OrderPlacedType } from "_/api/types";

export async function addProductToCart(id: string) {
    try {
        const userToken = await decodeAuthUserTkn();

        if (userToken) {
            const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                    "token": userToken 
                },
                body: JSON.stringify({ productId: id })
            });

            if(res.ok){
                const finalRes = await res.json();
            console.log("Add to cart response", finalRes);
            return finalRes.numOfCartItems;
            } else{
                return false;
            }

        } else {
           
            console.log("No token found");
            return { statusMsg: 'fail', message: 'You are not logged in' };
        }

    } catch (error) {
        console.log("Add to cart error", error);
        return { statusMsg: 'error', message: 'Something went wrong' };
    }
}


export async function removeProductFromCart(productId: string){
    try {
        const userToken = await decodeAuthUserTkn();

        if (userToken) {
            const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, {
                method: 'DELETE',
                headers: {
                    "Content-Type": "application/json",
                    "token": userToken 
                },
                body: JSON.stringify({ productId: productId })
            });

            if(res.ok){
                const finalRes = await res.json();
            console.log("Remove from cart response", finalRes);
            revalidatePath('/cart');

            return finalRes.numOfCartItems;
            } else{
                return false;
            }

        } else {
           
            console.log("No token found");
            return { statusMsg: 'fail', message: 'You are not logged in' };
        }

    } catch (error) {
        console.log("Add to cart error", error);
        return { statusMsg: 'error', message: 'Something went wrong' };
    }
}

export async function UpdateProductCounter(productId: string , newCount : number){
    try {
        const userToken = await decodeAuthUserTkn();

        if (userToken) {
            const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, {
                method: 'PUT',
                headers: {
                    "Content-Type": "application/json",
                    "token": userToken 
                },
                body: JSON.stringify({ productId: productId , count: newCount  })
            });

            if(res.ok){
                const finalRes = await res.json();
            console.log("update from cart response", finalRes);
            revalidatePath('/cart');

            return finalRes.numOfCartItems;
            } else{
                return false;
            }

        } else {
           
            console.log("No token found");
            return { statusMsg: 'fail', message: 'You are not logged in' };
        }

    } catch (error) {
        console.log("Add to cart error", error);
        return { statusMsg: 'error', message: 'Something went wrong' };
    }
}


export async function createCashOrder(cartId: string, BodyObj: OrderPlacedType) {
  try {
    const userToken = await decodeAuthUserTkn();
    if (!userToken) return { statusMsg: 'fail', message: 'You are not logged in' };

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        "token": userToken
      },
      body: JSON.stringify(BodyObj)
    });

    return res.ok; 
  } catch (error) {
    console.error("Cash Order Error", error);
    return false;
  }
}

export async function createCheckoutOrder(cartId: string, BodyObj: OrderPlacedType) {
  try {
    const userToken = await decodeAuthUserTkn();
    if (!userToken) return false;

    
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        "token": userToken
      },
      body: JSON.stringify(BodyObj)
    });

    if (res.ok) {
      const finalRes = await res.json();
      return finalRes.session.url;
    }
    return false;
  } catch (error) {
    console.error("Checkout Error", error);
    return false;
  }
}