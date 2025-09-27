"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import {
  HomeIcon,
  TagIcon,
  CubeIcon,
  ShoppingCartIcon,
  MegaphoneIcon,
  UsersIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline"

export default function Sidebar() {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  useEffect(() => {
    if (pathname.startsWith("/category")) setOpenMenu("category")
    if (pathname.startsWith("/product")) setOpenMenu("product")
    if (pathname.startsWith("/order")) setOpenMenu("order")
  }, [pathname])

  const toggleMenu = (menu: string) =>
    setOpenMenu(openMenu === menu ? null : menu)

  const activeClass = "bg-blue-600 text-white"
  const baseClass =
    "flex items-center gap-2 py-2 px-3 rounded hover:bg-gray-700 text-sm w-full text-left"

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-gray-900 text-gray-100 flex flex-col">
      {/* Profile */}
      <div className="p-6 flex flex-col items-center border-b border-gray-700">
        <img
          src="https://i.pravatar.cc/100"
          alt="Admin"
          className="w-14 h-14 rounded-full border-2 border-white"
        />
        <h2 className="mt-2 font-semibold text-sm">John Doe</h2>
        <p className="text-xs text-gray-400">Web Developer</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 text-sm">
        <Link
          href="/dashboard"
          className={`${baseClass} ${
            pathname === "/dashboard" ? activeClass : ""
          }`}
        >
          <HomeIcon className="w-4 h-4" />
          Dashboard
        </Link>

        {/* Category */}
        <button
          onClick={() => toggleMenu("category")}
          className={`${baseClass} justify-between ${
            pathname.startsWith("/category") ? activeClass : ""
          }`}
        >
          <span className="flex items-center gap-2">
            <TagIcon className="w-4 h-4" />
            Category
          </span>
          {openMenu === "category" ? (
            <ChevronDownIcon className="w-3 h-3" />
          ) : (
            <ChevronRightIcon className="w-3 h-3" />
          )}
        </button>
        {openMenu === "category" && (
          <div className="ml-8 space-y-1">
            <Link
              href="/dashboard/category/list"
              className={`block py-1 px-2 rounded hover:bg-gray-700 text-xs ${
                pathname === "/dashboard/category/list" ? activeClass : ""
              }`}
            >
              List Category
            </Link>
            <Link
              href="/dashboard/category/add"
              className={`block py-1 px-2 rounded hover:bg-gray-700 text-xs ${
                pathname === "/dashboard/category/add" ? activeClass : ""
              }`}
            >
              Add Category
            </Link>
          </div>
        )}

        {/* Product */}
        <button
          onClick={() => toggleMenu("product")}
          className={`${baseClass} justify-between ${
            pathname.startsWith("/product") ? activeClass : ""
          }`}
        >
          <span className="flex items-center gap-2">
            <CubeIcon className="w-4 h-4" />
            Product
          </span>
          {openMenu === "product" ? (
            <ChevronDownIcon className="w-3 h-3" />
          ) : (
            <ChevronRightIcon className="w-3 h-3" />
          )}
        </button>
        {openMenu === "product" && (
          <div className="ml-8 space-y-1">
            <Link
              href="/product/list"
              className={`block py-1 px-2 rounded hover:bg-gray-700 text-xs ${
                pathname === "/product/list" ? activeClass : ""
              }`}
            >
              List Product
            </Link>
            <Link
              href="/product/add"
              className={`block py-1 px-2 rounded hover:bg-gray-700 text-xs ${
                pathname === "/product/add" ? activeClass : ""
              }`}
            >
              Add Product
            </Link>
          </div>
        )}

        {/* Order */}
        <button
          onClick={() => toggleMenu("order")}
          className={`${baseClass} justify-between ${
            pathname.startsWith("/order") ? activeClass : ""
          }`}
        >
          <span className="flex items-center gap-2">
            <ShoppingCartIcon className="w-4 h-4" />
            Order
          </span>
          {openMenu === "order" ? (
            <ChevronDownIcon className="w-3 h-3" />
          ) : (
            <ChevronRightIcon className="w-3 h-3" />
          )}
        </button>
        {openMenu === "order" && (
          <div className="ml-8 space-y-1">
            <Link
              href="/order/list"
              className={`block py-1 px-2 rounded hover:bg-gray-700 text-xs ${
                pathname === "/order/list" ? activeClass : ""
              }`}
            >
              List Order
            </Link>
            <Link
              href="/order/add"
              className={`block py-1 px-2 rounded hover:bg-gray-700 text-xs ${
                pathname === "/order/add" ? activeClass : ""
              }`}
            >
              Add Order
            </Link>
          </div>
        )}

        {/* Ads */}
        <Link
          href="/ads"
          className={`${baseClass} ${
            pathname.startsWith("/ads") ? activeClass : ""
          }`}
        >
          <MegaphoneIcon className="w-4 h-4" />
          Ads
        </Link>

        {/* Visitor */}
        <Link
          href="/visitor"
          className={`${baseClass} ${
            pathname.startsWith("/visitor") ? activeClass : ""
          }`}
        >
          <UsersIcon className="w-4 h-4" />
          Visitor
        </Link>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700 text-sm">
        <Link
          href="/profile"
          className={`${baseClass} ${
            pathname.startsWith("/profile") ? activeClass : ""
          }`}
        >
          <UserCircleIcon className="w-4 h-4" />
          Profile
        </Link>
        <button
          onClick={() => {
            localStorage.removeItem("token")
            localStorage.removeItem("user")
            window.location.href = "/login" // redirect paksa
          }}
          className={`${baseClass}`}
        >
          <ArrowRightOnRectangleIcon className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  )
}
