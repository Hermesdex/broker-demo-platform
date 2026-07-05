import { ReactNode } from "react";
import { MemberSidebar } from "@/components/sidebar/member-sidebar";

export default function MemberLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <MemberSidebar />
      <div className="lg:pl-72">
        <main className="py-8 px-6">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
