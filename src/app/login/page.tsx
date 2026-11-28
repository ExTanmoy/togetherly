"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { showErrorToast, showSuccessToast } from "@/components/custom-toast";
import { authClient } from "@/lib/auth.client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e: React.SubmitEvent<HTMLElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries()) as {
      email: string;
      password: string;
    };

    setIsSubmitting(true);
    try {
      const { error } = await authClient.signIn.email({
        ...user,
      });
      if (error) {
        showErrorToast(
          "Login failed",
          error.message || "Invalid email or password. Please try again.",
        );
        return;
      }
      showSuccessToast(
        "Welcome back!",
        "You are signed in. Redirecting you home.",
      );
      router.push("/");
    } catch (error) {
      console.error("Login error:", error);
      showErrorToast(
        "Login failed",
        "Something went wrong. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const { error } = await authClient.signIn.social({ provider: "google" });
      if (error) {
        showErrorToast(
          "Google login failed",
          error.message ?? "Please try again.",
        );
      }
    } catch (err) {
      console.error("Google login error:", err);
      showErrorToast("Google login failed", "Something went wrong.");
    }
  };
  
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-6 my-5">
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to Signin to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Link
                    href="#"
                    className="ml-auto text-sm underline-offset-2 hover:underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input id="password" name="password" type="password" required />
              </Field>
              <Field>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Logging in..." : "Login"}
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={handleGoogleLogin}
                >
                  Login with Google
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <Link href="/signup">SignUp</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
