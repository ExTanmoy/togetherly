"use client"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { showErrorToast, showSuccessToast } from "@/components/custom-toast"
import { authClient } from "@/lib/auth.client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function SignUpPage() {
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSignUp = async (e:React.SubmitEvent<HTMLElement>) => {
        e.preventDefault()
        if (isSubmitting) return

        const formData = new FormData(e.target)
        const user = Object.fromEntries(formData.entries()) as {name: string, image: string, email: string, password: string}

        setIsSubmitting(true)
        try {
            const { error } = await authClient.signUp.email({
                ...user
            })
            if(error){
                showErrorToast(
                    "Sign up failed",
                    error.message || "We could not create your account. Please try again.",
                )
                return
            }
            showSuccessToast(
                "Account created!",
                "Welcome to Togetherly. Redirecting you home.",
            )
            router.push('/')
        } catch (error) {
            console.error("Sign up error:", error)
            showErrorToast(
                "Sign up failed",
                "Something went wrong. Please check your connection and try again.",
            )
        } finally {
            setIsSubmitting(false)
        }
    }
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-6 my-5">
      <Card>
        <CardHeader>
          <CardTitle>SignUp to your account</CardTitle>
          <CardDescription>
            Enter your info below to SignUp to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignUp}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="image">Image Url</FieldLabel>
                <Input
                  id="image"
                  name="image"
                  type="url"
                  placeholder="Your Image URL"
                  required
                />
              </Field>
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
                </div>
                <Input id="password" name="password" type="password" required />
              </Field>
              <Field>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Creating account..." : "SignUp"}
                </Button>
                <Button variant="outline" type="button">
                  SignUp with Google
                </Button>
                <FieldDescription className="text-center">
                  have an account? <Link href="/login">Login</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
