/* eslint-disable @next/next/no-img-element */
import { getUserCart } from '_/api/services/route.services';
import Link from 'next/link';
import { CartResponse } from '_/api/types';
import { HiOutlineTrash} from 'react-icons/hi2';
import { IoBagHandleOutline, IoArrowBackOutline } from 'react-icons/io5';
import { MdOutlineCreditCard } from 'react-icons/md';
import { FiChevronRight } from 'react-icons/fi';
import { Button } from "_/components/ui/button";
import { Card, CardContent } from "_/components/ui/card";
import { Separator } from "_/components/ui/separator";
import RemoveProductBtn from './RemoveProductBtn';
import UpdateProductCountBtn from './UpdateProductCountBtn';

export default async function CartPage() {
  const userCart = await getUserCart();
  const { totalCartPrice, products, _id } = (userCart as CartResponse);

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Header Section */}
      <header className="bg-emerald-600 text-white py-16 px-6 lg:px-12 w-full relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <nav className="flex items-center gap-2 text-sm text-emerald-100 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <FiChevronRight />
            <span className="font-medium text-white">Shopping Cart</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="bg-white/15 p-5 rounded-2xl backdrop-blur-md border border-white/20 shadow-2xl">
              <IoBagHandleOutline size={40} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight mb-2">My Shopping Bag</h1>
              <p className="text-emerald-50 text-lg opacity-90">
                You have {products?.length || 0} items in your cart.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Products List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-semibold text-slate-800">Cart Details</h2>
              <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                <HiOutlineTrash className="mr-2" size={18} /> Clear Cart
              </Button>
            </div>

            {products && products.length > 0 ? (
              products.map((item) => (
                <Card key={item._id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow rounded-2xl">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                      {/* Image */}
                      <div className="w-28 h-28 rounded-xl bg-slate-100 shrink-0 overflow-hidden border">
                        <img 
                          src={item.product.imageCover} 
                          alt={item.product.title} 
                          className="w-full h-full object-contain mix-blend-multiply p-2" 
                        />
                      </div>
                      
                      {/* Info */}
                      <div className="flex-1 min-w-0 text-center sm:text-left">
                        <h3 className="font-bold text-slate-900 truncate text-lg">
                          {item.product.title}
                        </h3>
                        <p className="text-emerald-600 font-bold text-xl mt-1">
                          {item.price} <span className="text-sm font-medium">EGP</span>
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 bg-slate-50 p-1 rounded-xl border">
                      <UpdateProductCountBtn id={item.product.id.toString() || ""} newCount={item.count - 1}/>
                        <span className="font-bold text-slate-700 w-4 text-center">{item.count}</span>
                         <UpdateProductCountBtn id={item.product.id.toString() || ""} newCount={item.count + 1} isIncrement/>
                      </div>

                      {/* Remove Button */}
                     <RemoveProductBtn id={item.product.id.toString() || ""}/>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="p-20 text-center border-dashed">
                <IoBagHandleOutline size={60} className="mx-auto text-slate-200 mb-4" />
                <p className="text-slate-400 font-medium">Your bag is empty</p>
                <Button asChild className="mt-4 bg-emerald-600 hover:bg-emerald-700">
                   <Link href="/">Start Shopping</Link>
                </Button>
              </Card>
            )}
            
            <Button variant="link" asChild className="text-emerald-600 p-0 font-semibold">
              <Link href="/" className="flex items-center gap-2">
                <IoArrowBackOutline size={18} /> Continue Shopping
              </Link>
            </Button>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-8 rounded-[2rem] border-none shadow-xl bg-white sticky top-8">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">{totalCartPrice} EGP</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Shipping Estimate</span>
                  <span className="text-emerald-600 font-medium italic underline underline-offset-4">Free</span>
                </div>
                
                <Separator className="my-4" />
                
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-slate-400">Total Price</p>
                    <p className="text-3xl font-black text-emerald-600 leading-none">
                      {totalCartPrice} <span className="text-sm font-bold">EGP</span>
                    </p>
                  </div>
                </div>
              </div>

              <Link href={`/cart/checkout/${_id}`}>
                <Button className="w-full mt-8 bg-emerald-600 hover:bg-emerald-700 h-14 rounded-2xl text-lg font-bold shadow-lg shadow-emerald-100 group transition-all">
                  Checkout Now
                  <MdOutlineCreditCard size={22} className="ml-3 group-hover:rotate-12 transition-transform" />
                </Button>
              </Link>
              
              <div className="flex items-center justify-center gap-2 mt-6 text-slate-400 text-xs">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Secure & Encrypted Checkout
              </div>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}