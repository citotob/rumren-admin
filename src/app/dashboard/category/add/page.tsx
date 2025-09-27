"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Toast from "@/components/Toast"

export default function AddCategoryPage() {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [error, setError] = useState("")
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("Unauthorized")

      const res = await fetch("http://localhost:5116/api/Categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, description }),
      })

      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || "Gagal tambah kategori")
      }

      setToast({ message: "Kategori berhasil ditambahkan", type: "success" })
      setTimeout(() => router.replace("/dashboard/category/list"), 1200)
    } catch (err: any) {
      setToast({ message: err.message, type: "error" })
    }
  }

  return (
    <div className="p-6">
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}

      <div className="w-full max-w-lg bg-white shadow p-6 rounded mx-auto">
        <h1 className="text-xl font-bold mb-4 text-center">Add Category</h1>
        {error && <p className="text-red-600 mb-2 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  )
}
