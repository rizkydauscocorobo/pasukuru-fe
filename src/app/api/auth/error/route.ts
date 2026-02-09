import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const error = searchParams.get("error");
  
  // Log the error for debugging
  console.error("NextAuth Error:", error);
  
  // Return error details for debugging
  return NextResponse.json({
    error: error || "Unknown authentication error",
    message: getErrorMessage(error),
    timestamp: new Date().toISOString(),
  }, { status: 400 });
}

function getErrorMessage(error: string | null): string {
  switch (error) {
    case "CredentialsSignin":
      return "Invalid credentials provided";
    case "OAuthSignin":
      return "OAuth sign-in failed";
    case "OAuthCallback":
      return "OAuth callback error";
    case "OAuthCreateAccount":
      return "Could not create OAuth account";
    case "EmailCreateAccount":
      return "Could not create email account";
    case "Callback":
      return "Callback URL error";
    case "OAuthAccountNotLinked":
      return "OAuth account not linked";
    case "EmailSignin":
      return "Email sign-in failed";
    case "CredentialsCallback":
      return "Credentials callback error";
    case "SessionRequired":
      return "Session required";
    default:
      return "An authentication error occurred";
  }
}