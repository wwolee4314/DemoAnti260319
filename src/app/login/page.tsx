import { LoginForm } from "@/components/login-form"

export const metadata = {
  title: "Login - DemoBoard",
  description: "Authenticate to access DemoBoard",
}

export default function LoginPage() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  )
}
