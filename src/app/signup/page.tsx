import { SignupForm } from "@/components/signup-form"

export const metadata = {
  title: "Sign Up - DemoBoard",
  description: "Create a new account on DemoBoard",
}

export default function SignUpPage() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <SignupForm />
      </div>
    </div>
  )
}
