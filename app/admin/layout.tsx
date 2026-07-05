import { ReactNode } from "react";
import { AdminSidebar } from "@/components/sidebar/admin-sidebar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <AdminSidebar />
      <div className="lg:pl-72">
        <main className="py-8 px-6">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
