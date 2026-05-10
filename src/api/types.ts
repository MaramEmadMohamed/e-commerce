export interface ProductsType{
  id: string | number;
  title: string;
  images: string[];
  imageCover: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount?: number;
  ratingsAverage: number;
  ratingsQuantity:number;
  category : CategoryType;
  brand: BrandType;
}

export interface CategoryType{
  _id:string | number;
  name: string;
  image: string;
  slug: string;
}

export interface BrandType{
  _id:string | number;
  name: string;
  image: string;
  slug: string;
}



export interface CartResponse{
  _id: string ;
  cartId: string;
  products: ItemType[];
  totalCartPrice: number;
}

export interface ItemType {
  count : number;
  _id: string ;
  price: number;
  product: ProductsType;
}

export interface OrderPlacedType {
  shippingAddress:{
        details: string,
        phone:number | string,
        city:string,
      postalCode:number|string
        }
}