"use client";

import { usePathname } from "next/navigation";
import Headear from "@/components/Headear";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";
const ChatbotWidget = dynamic(() => import("@/components/ChatbotWidget"), { ssr: false });

export default function ConditionalLayout({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return children;
  }

  return (
    <>
      <Headear />
      <main className="relative mt-16">{children}</main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}
