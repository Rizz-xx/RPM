import AdminLayout from "@/components/layout/AdminLayout";
import AuthGuard from "@/components/auth/AuthGuard";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <AdminLayout>
        {children}
      </AdminLayout>
    </AuthGuard>
  );
}