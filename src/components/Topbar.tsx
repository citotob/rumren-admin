"use client"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline"

export default function Topbar() {
  const pathname = usePathname()
  const [time, setTime] = useState<string>("--:--:--")
  const [date, setDate] = useState<string>("")

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      )
      setDate(
        now.toLocaleDateString("id-ID", {
          weekday: "long",
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      )
    }
    updateClock()
    const interval = setInterval(updateClock, 1000)
    return () => clearInterval(interval)
  }, [])

  // Breadcrumb sederhana
  const parts = pathname.split("/").filter(Boolean)
  const breadcrumb =
    parts.length > 0
      ? parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" / ")
      : "Dashboard"

  return (
    <header className="flex items-center justify-between bg-white shadow px-6 py-3 sticky top-0 z-10">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500">
        Home / <span className="font-semibold text-gray-700">{breadcrumb}</span>
      </div>

      {/* Search + Clock */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-8 pr-3 py-1.5 border rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        {/* Clock + Date */}
        <div className="flex flex-col items-end">
          <div className="px-3 py-1.5 bg-red-600 text-white rounded-md text-sm font-semibold">
            {time}
          </div>
          <div className="text-xs text-gray-500">{date}</div>
        </div>
      </div>
    </header>
  )
}
