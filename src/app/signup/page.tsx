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
import { authClient } from "@/lib/auth.client"
import Link from "next/link"
import { redirect } from "next/navigation"

export default function SignUpPage() {
    const handleSignUp = async (e:React.SubmitEvent<HTMLElement>) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const user = Object.fromEntries(formData.entries()) as {name: string, imageUrl: string, email: string, password: string}

        const {data, error} = await authClient.signUp.email({
            ...user
        })
        if(data){
            redirect('/')
        }
        if(error){
            console.log(error);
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
                <Button type="submit">SignUp</Button>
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
