/*
import type { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { supabase, isSupabaseConfigured } from "./supabase"

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "dummy-client-id",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "dummy-client-secret",
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google" && user.email && isSupabaseConfigured() && supabase) {
        try {
          // Check if user exists in our database
          const { data: existingUser } = await supabase.from("users").select("*").eq("email", user.email).single()

          if (!existingUser) {
            // Create new user in our database
            const { error } = await supabase.from("users").insert({
              full_name: user.name || "",
              email: user.email,
            })

            if (error) {
              console.error("Error creating user:", error)
            }
          }
        } catch (error) {
          console.error("Error during sign in:", error)
          // Continue with sign in even if database operation fails
        }
      }
      return true
    },
    async session({ session, token }) {
      if (session.user?.email && isSupabaseConfigured() && supabase) {
        try {
          // Get user data from our database
          const { data: userData } = await supabase.from("users").select("*").eq("email", session.user.email).single()

          if (userData) {
            session.user.id = userData.id
          }
        } catch (error) {
          console.error("Error fetching user data:", error)
        }
      }
      return session
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
  },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET || "fallback-secret-for-development",
}
*/

export const authOptions = null
