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
import { registerSchema } from "./register.schema";
import { RegisterValuesType } from "./register.types";
import { RegisterActions } from "./register.actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";



export default function RegisterForm() {

    const router = useRouter();


  const { control, handleSubmit } = useForm<RegisterValuesType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "",
    },
  });

  async function mySubmit(data: RegisterValuesType) {
    const registerSuccess =  await RegisterActions(data);
    if(registerSuccess){
      toast.success("Email Created Successfully!",{
        duration:3000 , position:'top-center'
      });
     setTimeout(() => {
       router.push('/login');
     },3000);
    } else{
      toast.error("Account Already Exists",{
        duration:3000 , position:'top-center'
      });

    }
  }
  return (
    <div>
     
          <form id="register-form" onSubmit={handleSubmit(mySubmit)}>
          
            <FieldGroup className="grid grid-cols-1 gap-6">
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      className="text-sm font-semibold mb-1"
                      htmlFor="name"
                    >
                      User Name
                    </FieldLabel>
                    <Input
                      {...field}
                      id="name"
                      placeholder="John Doe"
                      className="h-12"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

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
                name="phone"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      className="text-sm font-semibold mb-1"
                      htmlFor="phone"
                    >
                      Phone Number
                    </FieldLabel>
                    <Input
                      {...field}
                      id="phone"
                      type="tel"
                      placeholder="01xxxxxxxxx"
                      className="h-12"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* يمكنك وضع كلمة المرور وتأكيدها في سطر واحد إذا كان العرض كبيراً جداً */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                <Controller
                  name="rePassword"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        className="text-sm font-semibold mb-1"
                        htmlFor="rePassword"
                      >
                        Confirm Password
                      </FieldLabel>
                      <Input
                        {...field}
                        id="rePassword"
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
              </div>
            </FieldGroup>
          </form>
        
    </div>
  );
}
