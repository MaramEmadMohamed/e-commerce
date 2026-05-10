import { decodeAuthUserTkn } from "_/app/utils";
import { BrandType, CartResponse, CategoryType, ProductsType } from "../types";

export async function getAllProducts(): Promise<ProductsType[] | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products`,
      {},
    );
    const finalRes = await res.json();
    return finalRes.data;
  } catch (err) {
    console.log("Products Error", err);
  }
}

export async function getSpecificProduct(
  id: string,
): Promise<ProductsType | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
      {},
    );
    const finalRes = await res.json();
    return finalRes.data;
  } catch (err) {
    console.log("specific Products Error", err);
  }
}

export async function getSpecificBrand(
  id: string,
): Promise<BrandType | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands/${id}`,
      {},
    );
    const finalRes = await res.json();
    return finalRes.data;
  } catch (err) {
    console.log("specific Products Error", err);
  }
}

export async function getAllBrands(): Promise<BrandType[] | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands`,
      {},
    );
    const finalRes = await res.json();
    return finalRes.data;
  } catch (err) {
    console.log("BrandsError", err);
  }
}

export async function getAllCategories(): Promise<CategoryType[] | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories`,
      {},
    );
    const finalRes = await res.json();
    return finalRes.data;
  } catch (err) {
    console.log("Categories Error", err);
  }
}

export async function getUserCart(): Promise<CartResponse | undefined> {
  const userToken = await decodeAuthUserTkn();
  
    if (userToken) {
      try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          token: userToken,
        },
        // cache:'force-cache',
        // next:{
        //   tags:['getUserCart'],
        // }
      });
      const finalRes = await res.json();
      return finalRes.data;
    } catch (err) {
    console.log("Cart Error", err);
  }
  } else {
      console.log("No token found");
      return undefined;
    }
};