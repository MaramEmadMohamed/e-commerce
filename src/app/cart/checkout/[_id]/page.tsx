"use client";
import {
  IoArrowBackOutline,
  IoLocationOutline,
  IoCallOutline,
  IoBusinessOutline,
} from "react-icons/io5";
//import { MdOutlineCreditCard } from 'react-icons/md';
import { Button } from "_/components/ui/button";
import { Card, CardContent } from "_/components/ui/card";
import Link from "next/link";
import { createCashOrder, createCheckoutOrder } from "../../Cart.actions";
import { useParams, useRouter } from "next/navigation";
import { MdOutlineCreditCard } from "react-icons/md";
import { useRef } from "react";
import { Input } from "_/components/ui/input";
import { Label } from "_/components/ui/label";
import { toast } from "sonner";
import { CartContextType, useCart } from "_/app/_context/cartContext";
import { OrderPlacedType } from "_/api/types";
export default function Page() {
  const detailsRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLInputElement>(null);
  const postalCodeRef = useRef<HTMLInputElement>(null);

  const { id } = useParams();
  const { updateNumOfCartItems } = useCart() as CartContextType;

  const router = useRouter();

  async function handleCashOrder() {
    const obj: OrderPlacedType = {
      shippingAddress: {
        details: detailsRef.current?.value || "",
        phone: phoneRef.current?.value || "",
        city: cityRef.current?.value || "",
        postalCode: postalCodeRef.current?.value || "",
      },
    };

    const isOrderCreated = await createCashOrder(id?.toString() || "", obj);

    if (isOrderCreated) {
      toast.success("Order Created Successfully!", { position: "top-center" });
      // revalidatePath('/cart')
      updateNumOfCartItems(0);
      router.push("/");
    } else {
      toast.error("Failed to create order!", { position: "top-center" });
    }
  }

  async function handleCheckoutOrder() {
    const obj: OrderPlacedType = {
      shippingAddress: {
        details: detailsRef.current?.value || "",
        phone: phoneRef.current?.value || "",
        city: cityRef.current?.value || "",
        postalCode: postalCodeRef.current?.value || "",
      },
    };

    const link = await createCheckoutOrder(id?.toString() || "", obj);

    if (link === false) {
      toast.error("Failed to create order!", { position: "top-center" });
    } else {
      window.open(link, "_blank")
      }
  }

  return (
    <div className="lg:col-span-2 max-w-3xl mx-auto py-12 px-4">
      <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
        <CardContent className="p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-600">
              <IoLocationOutline size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Delivery Address
              </h2>
              <p className="text-slate-500 text-sm">
                Where should we send your order?
              </p>
            </div>
          </div>

          <form className="space-y-6">
            {/* City */}
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-slate-700 ml-1">
                City
              </Label>
              <div className="relative">
                <IoBusinessOutline
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={20}
                />
                <Input
                  ref={cityRef}
                  type="text"
                  placeholder="ex:Alexandria"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            {/* Details */}
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-slate-700 ml-1">
                Address Details
              </Label>
              <div className="relative">
                <IoLocationOutline
                  className="absolute left-4 top-4 text-slate-400"
                  size={20}
                />
                <Input
                  ref={detailsRef}
                  type="text"
                  placeholder="ex:303 Gamal Abd El Nasir Miami"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-slate-700 ml-1">
                Phone Number
              </Label>
              <div className="relative">
                <IoCallOutline
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={20}
                />
                <Input
                  ref={phoneRef}
                  type="tel"
                  placeholder="ex:01550208559"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="space-y-4 flex flex-col mt-4">
              <Button
                type="button"
                onClick={handleCashOrder}
                className="w-full bg-emerald-600 hover:bg-emerald-700 h-14 rounded-2xl text-lg font-bold shadow-lg transition-transform active:scale-95"
              >
                Confirm Cash Order
                <IoBusinessOutline size={22} className="ml-3" />
              </Button>

              <Button
                type="button"
                onClick={handleCheckoutOrder}
                className="w-full bg-blue-600 hover:bg-blue-700 h-14 rounded-2xl text-lg font-bold shadow-lg transition-transform active:scale-95"
              >
                Confirm Online Order
                <MdOutlineCreditCard size={22} className="ml-3" />
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Button
        variant="link"
        asChild
        className="text-emerald-600 mt-6 p-0 font-semibold"
      >
        <Link href="/cart" className="flex items-center gap-2">
          <IoArrowBackOutline size={18} /> Return to Cart
        </Link>
      </Button>
    </div>
  );
}
