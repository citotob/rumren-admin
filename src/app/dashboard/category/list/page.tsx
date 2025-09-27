"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Toast from "@/components/Toast"

interface Category {
  id: number
  name: string
  description?: string | null
}

export default function CategoryListPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)
  const router = useRouter()

  const fetchCategories = () => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.replace("/login")
      return
    }

    fetch("http://localhost:5116/api/Categories", {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text()
          throw new Error(text || "Gagal ambil data")
        }
        return res.json()
      })
      .then((data: Category[]) => setCategories(data))
      .catch((err) => {
        console.error(err)
        setError("Tidak bisa ambil data kategori")
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchCategories()
  }, [router])

  async function handleDelete(id: number) {
    if (!confirm("Yakin mau hapus kategori ini?")) return

    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("Unauthorized")

      const res = await fetch(`http://localhost:5116/api/Categories/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || "Gagal hapus kategori")
      }

      setToast({ message: "Kategori berhasil dihapus", type: "success" })
      fetchCategories()
    } catch (err: any) {
      setToast({ message: err.message, type: "error" })
    }
  }

  if (loading) return <div className="p-6">Loading...</div>
  if (error) return <div className="p-6 text-red-600">{error}</div>

  return (
    <div className="p-6">
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">List Category</h1>
        <button
          onClick={() => router.push("/dashboard/category/add")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          + Add Category
        </button>
      </div>

      <table className="min-w-full bg-white rounded-lg shadow overflow-hidden">
        <thead className="bg-gray-100 text-sm text-gray-700">
          <tr>
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Description</th>
            <th className="px-4 py-2 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id} className="border-t hover:bg-gray-50 text-sm text-gray-800">
              <td className="px-4 py-2">{cat.id}</td>
              <td className="px-4 py-2">{cat.name}</td>
              <td className="px-4 py-2">{cat.description || "-"}</td>
              <td className="px-4 py-2 text-center space-x-2">
                {/* 🔗 Tombol Edit */}
                <button
                  onClick={() => router.push(`/dashboard/category/edit/${cat.id}`)}
                  className="px-2 py-1 text-xs bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  Edit
                </button>

                {/* ❌ Tombol Delete */}
                <button
                  onClick={() => handleDelete(cat.id)}
                  className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
