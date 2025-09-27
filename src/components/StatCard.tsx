import { ReactNode } from "react"

export default function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string
  value: string | number
  icon: ReactNode
  color?: string
}) {
  return (
    <div
      className={`flex items-center p-4 rounded-lg shadow text-white ${color ?? "bg-gray-800"}`}
    >
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 mr-4">
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="uppercase text-sm">{title}</p>
      </div>
    </div>
  )
}
