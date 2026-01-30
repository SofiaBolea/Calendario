import { useState } from 'react'
import { format } from 'date-fns'

interface TaskFormProps {
  date: Date
  onSave: (task: { title: string; date: Date }) => void
}

export const TaskForm = ({ date, onSave }: TaskFormProps) => {
  const [title, setTitle] = useState('')

  const submit = () => {
    if (!title.trim()) return
    onSave({ title, date })
    setTitle('')
  }

  return (
    <div>
      <h3 className="form-title">Nueva tarea</h3>
      <p className="form-date">{date && format(date, 'dd/MM/yyyy')}</p>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Título"
        className="input"
      />
      <button onClick={submit} className="btn btn-primary" style={{ marginTop: 12 }}>
        Guardar
      </button>
    </div>
  )
}
