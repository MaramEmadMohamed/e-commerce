import { BrandType, CategoryType } from './../../api/types';
import { ProductsType } from "_/api/types";

export interface CardDetailsProps { 
  item?: ProductsType , 
  category?: CategoryType,
  brand?: BrandType
}