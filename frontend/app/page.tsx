'use client';

import AddTask from "./components/AddTask"
import TaskList from "./components/TaskList"

export default function Page() {
  return (
    <main className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-6 text-center">AI SDLC To-Do Demo ✅</h1>
      <AddTask onAdd={() => window.location.reload()} />
      <TaskList />
    </main>
  )
}
