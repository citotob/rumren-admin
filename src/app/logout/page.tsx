"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function LogoutPage() {
  const router = useRouter()

  useEffect(() => {
    // hapus cookie token dengan fetch ke backend endpoint logout
    fetch("http://localhost:5000/api/Auth/logout", {
      method: "POST",
      credentials: "include",
    }).finally(() => {
      router.replace("/login")
    })
  }, [router])

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-gray-600">Logging out...</p>
    </div>
  )
}
