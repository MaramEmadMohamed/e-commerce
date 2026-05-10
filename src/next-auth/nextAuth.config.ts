import { NextAuthOptions } from "next-auth";
import { jwtDecode } from 'jwt-decode';
import Credentials from "next-auth/providers/credentials";

export const nextAuthConfig: NextAuthOptions = {
  providers: [
    Credentials({
      name: "Fresh Cart Credentials",
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const res = await fetch(
          `https://ecommerce.routemisr.com/api/v1/auth/signin`,
          {
            method: "POST",
            body: JSON.stringify(credentials),
            headers: { "Content-Type": "application/json" },
          },
        );
        const finalRes = await res.json();
        console.log("finalRes login", finalRes);

        if (res.ok) {
          const { name, email } = finalRes.user;
          const data: { id:string } = jwtDecode(finalRes.token)
          return {
             name,
             email,
              id: data.id,
            tokenCredentials:finalRes.token,
         };
        }
        return null;
      },
    }),
  ],


  callbacks:{
    jwt: function (param){
        if (param.user){
         param.token.routeToken = param.user?.tokenCredentials;
         param.token.id = param.user.id;

        }
        return param.token;
    },
    session: function(param)
    {
      param.session.user.id = param.token.id;


        return param.session;
    }
  },

   jwt: {
    maxAge: 60 * 60 * 24 * 3,
  },

  pages: {
    signIn: "/login",
  },
};
