"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "_/components/ui/field";

import { Input } from "_/components/ui/input";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { LoginValuesType } from "./login.types";
import { loginSchema } from "./login.schema";
import { signIn } from "next-auth/react";
import { getUserLoggedInCart } from "./login.actions";
import { CartContextType, useCart } from "_/app/_context/cartContext";



export default function LoginForm() {

    const router = useRouter();
 const {updateNumOfCartItems} = (useCart()  as CartContextType);
    

  const { control, handleSubmit } = useForm<LoginValuesType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",     
      password: "",
    },
  });

  async function mySubmit(data: LoginValuesType) {

    const res = await signIn('credentials' , {...data , redirect:false});

    if (res?.ok){ 
      toast.success("Welcome back! Logging you in...",{
        duration:3000 , position:'top-center'
      });
       const res = await getUserLoggedInCart();
       updateNumOfCartItems(res?.products.length || 0)
     setTimeout(() => {
       router.push('/');
     },3000);
    } else{
      toast.error("Invalid email or password",{
        duration:3000 , position:'top-center'
      });
    }

  }
  return (
    <div>
          <form id="login-form" onSubmit={handleSubmit(mySubmit)}>
          
            <FieldGroup className="grid grid-cols-1 gap-6">
              
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      className="text-sm font-semibold mb-1"
                      htmlFor="email"
                    >
                      Email Address
                    </FieldLabel>
                    <Input
                      {...field}
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      className="h-12"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
           
             
                <Controller
                  name="password"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        className="text-sm font-semibold mb-1"
                        htmlFor="password"
                      >
                        Password
                      </FieldLabel>
                      <Input
                        {...field}
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        className="h-12"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                
              
            </FieldGroup>
          </form>
        
    </div>
  );
}
