"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";

export default function FooterWrapper() {
  const pathname = usePathname();

  const showCTA = pathname !== "/contact";

  return <Footer showCTA={showCTA} />;
}