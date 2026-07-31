import { LayoutDashboard, BookOpen, Package, Image, Users, UserCheck } from "lucide-react";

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
    title: "Peserta",
    href: "/dashboard/peserta",
    icon: UserCheck,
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
