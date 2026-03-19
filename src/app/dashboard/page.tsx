import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center space-y-4 bg-muted/20 p-6 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-primary">Dashboard</h1>
      <p className="text-muted-foreground text-lg max-w-md">
        Welcome to your account! You have successfully authenticated.
      </p>
      <div className="pt-6">
        <Link href="/login" tabIndex={-1}>
          <Button variant="outline">Sign Out</Button>
        </Link>
      </div>
    </div>
  )
}
