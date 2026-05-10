"use client"

import RegisterForm from "./RegisterForm"
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "_/components/ui/card";
import { Button } from "_/components/ui/button";




export default function RegisterPage() {
 

  

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
      <Card className="w-full max-w-2xl shadow-lg transition-all duration-300">
        <CardHeader className="mt-7 space-y-2 text-center pb-8">
          <CardTitle className="text-3xl font-bold text-gray-800">
            Create an account
          </CardTitle>
          <CardDescription className="text-base">
            Enter your details below to create your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          
      <RegisterForm/>
      </CardContent>

        <CardFooter className="flex flex-col gap-4 mt-4">
          <Button
            type="submit"
            form="register-form"
            className="w-full h-12 bg-green-500 hover:bg-green-600 text-white text-lg font-bold rounded-xl"
          >
            Register Now
          </Button>
          <p className="text-sm text-center text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-green-600 hover:underline font-medium"
            >
              Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}