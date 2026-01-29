import { CalendarCell } from './CalendarCell'
import type { Task } from '../../hooks/useTasks'

interface CalendarGridProps {
  days: Date[]
  currentMonth: Date
  tasks: Task[]
  onCreateTask: (date: Date) => void
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const CalendarGrid = ({ days, currentMonth, tasks, onCreateTask }: CalendarGridProps) => (
  <div className="calendar-grid">
    {WEEKDAYS.map((day) => (
      <div key={day} className="weekday-header" style={{ textAlign: 'center', fontWeight: 'bold', padding: '8px', background: '#f1f5f9' }}>
        {day}
      </div>
    ))}
    {days.map((day: Date) => (
      <CalendarCell
        key={day.toISOString()}
        date={day}
        currentMonth={currentMonth}
        tasks={tasks}
        onCreateTask={onCreateTask}
      />
    ))}
  </div>
)
