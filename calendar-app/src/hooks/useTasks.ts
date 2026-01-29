import { useState } from 'react'

export interface Task {
  id: string
  title: string
  date: Date
  color?: string
}

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([])

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask = {
      ...task,
      id: crypto.randomUUID(),
    }
    setTasks((prev) => [...prev, newTask])
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  return {
    tasks,
    addTask,
    deleteTask,
  }
}
