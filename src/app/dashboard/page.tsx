"use client"
import StatCard from "../../components/StatCard"
import {
  CubeIcon,
  TagIcon,
  UserGroupIcon,
  ClockIcon,
} from "@heroicons/react/24/solid"

export default function DashboardPage() {
  return (
    <div>
      <div className="grid md:grid-cols-4 gap-6">
        <StatCard
          title="Category"
          value="2"
          icon={<TagIcon className="w-6 h-6" />}
          color="bg-gray-800"
        />
        <StatCard
          title="Product"
          value="2"
          icon={<CubeIcon className="w-6 h-6" />}
          color="bg-gray-700"
        />
        <StatCard
          title="Visitor"
          value="63"
          icon={<UserGroupIcon className="w-6 h-6" />}
          color="bg-gray-600"
        />
        <StatCard
          title="Time"
          value="19:39"
          icon={<ClockIcon className="w-6 h-6" />}
          color="bg-red-600"
        />
      </div>
    </div>
  )
}
