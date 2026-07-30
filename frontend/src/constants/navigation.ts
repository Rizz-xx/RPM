import { LayoutDashboard, BookOpen, Package, Image, Users } from "lucide-react";

export const menus = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Program Pelatihan",
    href: "/dashboard/program",
    icon: BookOpen,
  },
  {
    title: "Produk",
    href: "/dashboard/produk",
    icon: Package,
  },
  {
    title: "Galeri",
    href: "/dashboard/galeri",
    icon: Image,
  },
  {
    title: "Users",
    href: "/dashboard/users",
    icon: Users,
  },
];
