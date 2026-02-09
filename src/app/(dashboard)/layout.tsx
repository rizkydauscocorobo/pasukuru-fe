import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { PageLoadingSpinner } from "@/components/page-loading-spinner";
import { AdminPanelLayout } from "@/components/dashboard/admin-panel-layout";
import { DEFAULT_UNAUTHENTICATED_REDIRECT } from "@/config/defaults";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { HeaderProvider } from "@/providers/header-provider";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect(DEFAULT_UNAUTHENTICATED_REDIRECT);
  }

  return (
    <HeaderProvider>
      <AdminPanelLayout>
        <Suspense fallback={<PageLoadingSpinner />}>{children}</Suspense>
      </AdminPanelLayout>
    </HeaderProvider>
  );
}
