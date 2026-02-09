import LoginForm from "@/app/(auth)/_components/LoginForm";
import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  return (
    <section className="space-y-4">
      <Image
        src="/logo/logo.svg"
        alt="Passukuru Logo"
        width={120}
        height={52}
        className="mx-auto pb-2"
      />
      <div className="text-center">
        <p className="text-2xl font-semibold">Welcome to Passukuru</p>
        <p className="text-gray-600">Login to continue</p>
      </div>
      <div>
        <LoginForm />
        {/* Registration Navigation */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
            >
              Sign up here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
