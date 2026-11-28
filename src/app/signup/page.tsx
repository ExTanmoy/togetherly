"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Check, Circle } from "lucide-react"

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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { showErrorToast, showSuccessToast } from "@/components/custom-toast"
import { authClient } from "@/lib/auth.client"
import { cn } from "@/lib/utils"

interface SignUpForm {
  name: string
  image: string
  email: string
  password: string
}

type FormErrors = Partial<Record<keyof SignUpForm, string>>

const PASSWORD_RULES = [
  {
    id: "length",
    label: "8–128 characters",
    test: (value: string) => value.length >= 8 && value.length <= 128,
  },
  {
    id: "uppercase",
    label: "At least one uppercase letter (A–Z)",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    id: "lowercase",
    label: "At least one lowercase letter (a–z)",
    test: (value: string) => /[a-z]/.test(value),
  },
  {
    id: "number",
    label: "At least one number (0–9)",
    test: (value: string) => /\d/.test(value),
  },
] as const

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidImageUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

function validateSignUpForm(values: SignUpForm): FormErrors {
  const errors: FormErrors = {}
  const name = values.name.trim()

  if (name.length < 2) {
    errors.name = "Please enter at least 2 characters."
  } else if (name.length > 60) {
    errors.name = "Name must be 60 characters or fewer."
  }

  if (!isValidImageUrl(values.image.trim())) {
    errors.image = "Enter a valid image URL starting with http:// or https://."
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address."
  }

  if (!PASSWORD_RULES.every((rule) => rule.test(values.password))) {
    errors.password = "Your password must meet all the requirements below."
  }

  return errors
}

export default function SignUpPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [form, setForm] = useState<SignUpForm>({
    name: "",
    image: "",
    email: "",
    password: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const updateField = (field: keyof SignUpForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleSignUp = async (e: React.SubmitEvent<HTMLElement>) => {
    e.preventDefault()
    if (isSubmitting) return

    const validationErrors = validateSignUpForm(form)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      showErrorToast(
        "Check your details",
        "Please fix the highlighted fields and try again.",
      )
      return
    }

    setIsSubmitting(true)
    try {
      const { error } = await authClient.signUp.email({
        name: form.name.trim(),
        image: form.image.trim(),
        email: form.email.trim(),
        password: form.password,
      })
      if (error) {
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
      router.push("/")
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
          <CardTitle>SignUp to your account</CardTitle>
          <CardDescription>
            Enter your info below to SignUp to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignUp} noValidate>
            <FieldGroup>
              <Field data-invalid={Boolean(errors.name)}>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  autoComplete="name"
                  maxLength={60}
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? "name-hint name-error" : "name-hint"
                  }
                  required
                />
                <FieldDescription id="name-hint">
                  2–60 characters.
                </FieldDescription>
                <FieldError id="name-error">{errors.name}</FieldError>
              </Field>

              <Field data-invalid={Boolean(errors.image)}>
                <FieldLabel htmlFor="image">Image URL</FieldLabel>
                <Input
                  id="image"
                  name="image"
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  autoComplete="url"
                  value={form.image}
                  onChange={(e) => updateField("image", e.target.value)}
                  aria-invalid={Boolean(errors.image)}
                  aria-describedby={
                    errors.image ? "image-hint image-error" : "image-hint"
                  }
                  required
                />
                <FieldDescription id="image-hint">
                  A valid http:// or https:// image URL.
                </FieldDescription>
                <FieldError id="image-error">{errors.image}</FieldError>
              </Field>

              <Field data-invalid={Boolean(errors.email)}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "email-hint email-error" : "email-hint"
                  }
                  required
                />
                <FieldDescription id="email-hint">
                  We&apos;ll never share your email.
                </FieldDescription>
                <FieldError id="email-error">{errors.email}</FieldError>
              </Field>

              <Field data-invalid={Boolean(errors.password)}>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  maxLength={128}
                  value={form.password}
                  onChange={(e) => updateField("password", e.target.value)}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password
                      ? "password-rules password-error"
                      : "password-rules"
                  }
                  required
                />
                <div
                  id="password-rules"
                  className="rounded-lg border border-border/70 bg-muted/30 p-3"
                >
                  <p className="text-xs font-semibold text-foreground">
                    Password requirements
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {PASSWORD_RULES.map((rule) => {
                      const met = rule.test(form.password)
                      return (
                        <li
                          key={rule.id}
                          className={cn(
                            "flex items-center gap-2 text-xs",
                            met ? "text-brand" : "text-muted-foreground",
                          )}
                        >
                          {met ? (
                            <Check
                              className="size-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="size-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span className="sr-only">
                            {met ? "Met:" : "Not met:"}
                          </span>
                          <span>{rule.label}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
                <FieldError id="password-error">{errors.password}</FieldError>
              </Field>

              <Field>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Creating account..." : "SignUp"}
                </Button>
                <Button variant="outline" type="button" onClick={handleGoogleLogin}>
                  SignIn with Google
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
