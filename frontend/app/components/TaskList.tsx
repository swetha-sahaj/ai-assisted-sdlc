"use client"

import { useEffect, useState } from "react"
import axios from "axios"

interface Task {
  id: number
  title: string
  completed: boolean
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([])

  const loadTasks = async () => {
    const res = await axios.get("/api/tasks")
    setTasks(res.data)
  }

  const markComplete = async (id: number) => {
    await axios.put(`/api/tasks/${id}/complete`)
    loadTasks()
  }

  useEffect(() => {
    loadTasks()
  }, [])

  return (
    <div>
      {tasks.length === 0 && <p className="text-gray-500">No tasks yet.</p>}
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`flex justify-between items-center border p-2 rounded ${
              task.completed ? "bg-green-100" : ""
            }`}
          >
            <span className={task.completed ? "line-through text-gray-500" : ""}>
              {task.title}
            </span>
            {!task.completed && (
              <button
                onClick={() => markComplete(task.id)}
                className="text-sm bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
              >
                Done
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
