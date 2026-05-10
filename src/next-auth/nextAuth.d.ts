import NextAuth, { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      tokenCredentials?: string;
    } & DefaultSession["user"]
  }

  interface User {
    id: string;
    tokenCredentials?: string;
    
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    routeToken?: string;
  }
}