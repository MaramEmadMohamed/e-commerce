// utils.ts
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function decodeAuthUserTkn(): Promise<string | null> {
    const cookieStore = await cookies();
    
    const token = 
        cookieStore.get("next-auth.session-token")?.value || 
        cookieStore.get("__Secure-next-auth.session-token")?.value;

    const secret = process.env.NEXTAUTH_SECRET;


    if (!token || !secret) {
        console.error("Missing token or NEXTAUTH_SECRET");
        return null;
    }

    try {
        const jwtRes = await decode({ 
            token: token, 
            secret: secret 
        });

        return (jwtRes?.routeToken as string) || null;
    } catch (error) {
        console.error("Decode error:", error);
        return null;
    }
}