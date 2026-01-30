import { useState } from 'react'
import { useCalendar } from '../../hooks/useCalendar'
import { useTasks } from '../../hooks/useTasks'
import { CalendarHeader } from './CalendarHeader'
import { CalendarGrid } from './CalendarGrid'
import { TaskModal } from '../tasks/TaskModal'
import { TaskForm } from '../tasks/TaskForm'

export const Calendar = () => {
  const { currentMonth, days, nextMonth, prevMonth } = useCalendar()
  const { tasks, addTask } = useTasks()
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const handleSaveTask = (task: { title: string; date: Date }) => {
    addTask(task)
    setSelectedDate(null)
  }

  return (
    <div className="card">
      <CalendarHeader currentMonth={currentMonth} onNext={nextMonth} onPrev={prevMonth} />
      <CalendarGrid
        days={days}
        currentMonth={currentMonth}
        tasks={tasks}
        onCreateTask={setSelectedDate}
      />

      <TaskModal open={!!selectedDate} onClose={() => setSelectedDate(null)}>
        {selectedDate && <TaskForm date={selectedDate} onSave={handleSaveTask} />}
      </TaskModal>
    </div>
  )
}
