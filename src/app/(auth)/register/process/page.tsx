import CompleteRegisterForm from "@/app/(auth)/_components/CompleteRegisterForm";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Suspense } from "react";

interface RegisterPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function validateToken(
  token: string | string[] | undefined
): Promise<boolean> {
  if (!token || Array.isArray(token)) {
    return false;
  }

  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;
    if (!backendUrl) {
      console.error("NEXT_PUBLIC_BACKEND_API_URL is not configured");
      return false;
    }

    const response = await fetch(
      `${backendUrl}/register/check-validity-token?token=${encodeURIComponent(
        token
      )}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        // Add cache control for better performance
        cache: "no-store", // Ensure fresh validation each time
      }
    );

    if (!response.ok) {
      console.error(
        `Token validation failed: ${response.status} ${response.statusText}`
      );
      return false;
    }

    const result = await response.json();
    return result.data.valid === true || result.data.isValid === true;
  } catch (error) {
    console.error("Error validating token:", error);
    return false;
  }
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
    </div>
  );
}

export default async function RegisterPage({
  searchParams,
}: RegisterPageProps) {
  // Await the searchParams Promise to access its properties
  const resolvedSearchParams = await searchParams;
  const token = resolvedSearchParams.token;

  // Validate token and redirect if invalid
  const isValid = await validateToken(token);

  if (!isValid) {
    redirect("/register?error=invalid_token");
  }

  return (
    <section className="space-y-4">
      <Image
        src="/logo/logo.svg"
        alt="Passukuru Logo"
        width={120}
        height={52}
        priority // Load logo with high priority
        className="mx-auto"
      />

      <div className="text-center space-y-2">
        <h1 className="text-2xl font-semibold text-gray-900">
          Complete your registration
        </h1>
        <p className="text-gray-600">
          Join Passukuru today and start your journey
        </p>
      </div>

      <div className="mt-4">
        <Suspense fallback={<LoadingSpinner />}>
          <CompleteRegisterForm
            token={typeof token === "string" ? token : ""}
          />
        </Suspense>
      </div>
    </section>
  );
}
