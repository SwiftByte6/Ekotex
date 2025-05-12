'use client'
import About from "@/components/About";
import Application from "@/components/Application";
import Contanct from "@/components/Contanct";
import Main from "@/components/Main";
import Products from "@/components/Products";
import Review from "@/components/Review";
import Specialized from "@/components/Specialized";
import { Toaster } from "react-hot-toast";




export default function Home() {

  return (
    <>

      <Toaster
        position="top-right"
        toastOptions={{
      
          success: {
            style: {
              background: '#10B981', // Green background (Tailwind: bg-green-500)
              color: '#FFFFFF', // White text
              fontWeight: '600', // Tailwind font-semibold
              borderRadius: '8px', // Rounded corners (Tailwind: rounded-lg)
            },
          },

        }}
      />
      <Main />

      <About />
      <Specialized />
      <Products />
      <Application />
      <Review />
      <Contanct />
    </>
  );
}
