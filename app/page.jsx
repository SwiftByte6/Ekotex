'use client'
import About from "@/components/About";
import Application from "@/components/Application";
import Contanct from "@/components/Contanct";
import Main from "@/components/Main";
import Products from "@/components/Products";
import Review from "@/components/Review";
import Specialized from "@/components/Specialized";



export default function Home() {
  
  return (
    <>

      <Main />
      <About />
      <Specialized />
      <Products />
      <Application />
      <Review/>
      <Contanct/>
    </>
  );
}
