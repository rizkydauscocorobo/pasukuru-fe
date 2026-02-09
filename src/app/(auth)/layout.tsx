import * as React from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { PageLoadingSpinner } from "@/components/page-loading-spinner";
import { authOptions } from "../api/auth/[...nextauth]/route";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default async function AuthLayout({
  children,
}: AuthLayoutProps): Promise<React.ReactElement> {
  const session = await getServerSession(authOptions);
  console.log(session);
  if (session) {
    redirect("/");
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-dark">
      <div className="bg-white px-8 pt-12 pb-10 mx-4 w-full md:w-fit md:min-w-lg">
        <Suspense fallback={<PageLoadingSpinner />}>{children}</Suspense>
      </div>
    </div>
  );
}
