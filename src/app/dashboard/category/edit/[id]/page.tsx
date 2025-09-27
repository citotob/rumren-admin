"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Toast from "@/components/Toast"
import ConfirmDialog from "@/components/ConfirmDialog"

export default function EditCategoryPage() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.replace("/login")
      return
    }

    fetch(`http://localhost:5116/api/Categories/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Gagal ambil data kategori")
        return res.json()
      })
      .then((data) => {
        setName(data.name)
        setDescription(data.description || "")
      })
      .catch((err) => setToast({ message: err.message, type: "error" }))
      .finally(() => setLoading(false))
  }, [id, router])

  async function handleUpdate() {
    try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("Unauthorized")

      const res = await fetch(`http://localhost:5116/api/Categories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: Number(id), name, description }),
      })

      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || "Gagal update kategori")
      }

      setToast({ message: "Kategori berhasil diupdate", type: "success" })
      setTimeout(() => router.replace("/dashboard/category/list"), 1200)
    } catch (err: any) {
      setToast({ message: err.message, type: "error" })
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setShowConfirm(true) // tampilkan dialog konfirmasi
  }

  if (loading) {
    return (
      <div className="p-6">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="p-6">
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}

      {showConfirm && (
        <ConfirmDialog
          message="Apakah Anda yakin ingin menyimpan perubahan kategori ini?"
          onConfirm={() => {
            setShowConfirm(false)
            handleUpdate()
          }}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      <div className="max-w-lg bg-white shadow p-6 rounded mx-auto">
        <h1 className="text-xl font-bold mb-4 text-center">Edit Category</h1>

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
            Update
          </button>
        </form>
      </div>
    </div>
  )
}
