"use client";
import RegisterForm from "@/app/(auth)/_components/RegisterForm";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

export default function RegisterPage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const searchParams = useSearchParams();

  // Watcher for URL parameters to check for invalid_token error
  useEffect(() => {
    const error = searchParams.get("error");

    if (error === "invalid_token") {
      toast.error("Invalid URL or verification link has expired");
    }
  }, [searchParams]);

  return (
    <section className="space-y-4">
      <Image
        src="/logo/logo.svg"
        alt="Passukuru Logo"
        width={120}
        height={52}
        className="mx-auto"
      />
      {isSuccess ? (
        <div className="text-center">
          <p className="text-2xl font-semibold">Email Sent Successfully</p>
          <p className="text-gray-600">
            Please check your email for a link to complete your registration.
          </p>
        </div>
      ) : (
        <>
          <div className="text-center">
            <p className="text-2xl font-semibold">Create Your Account</p>
            <p className="text-gray-600">Join Passukuru today</p>
          </div>
          <div className="mt-4">
            <RegisterForm setIsSuccess={setIsSuccess} />

            {/* Login Navigation */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
