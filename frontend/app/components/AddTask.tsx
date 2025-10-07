"use client"

import { useState } from "react"
import axios from "axios"

export default function AddTask({ onAdd }: { onAdd: () => void }) {
  const [title, setTitle] = useState("")

  const handleAdd = async () => {
    if (!title.trim()) return
    await axios.post("/api/tasks", { title })
    setTitle("")
    onAdd()
  }

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="New task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 rounded w-full"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
      >
        Add
      </button>
    </div>
  )
}
