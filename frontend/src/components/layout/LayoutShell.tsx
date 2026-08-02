"use client";

import { usePathname } from "next/navigation";
import PublicHeader from "@/components/layout/PublicHeader";
import Footer from "@/components/layout/Footer";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");
  const isLogin = pathname === "/login";

  if (isDashboard || isLogin) {
    return <>{children}</>;
  }

  return (
    <>
      <PublicHeader />
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  );
}
