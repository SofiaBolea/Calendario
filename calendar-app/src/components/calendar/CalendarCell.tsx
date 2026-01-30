import { isSameMonth, isToday, isSameDay } from 'date-fns'
import type { Task } from '../../hooks/useTasks'

interface CalendarCellProps {
  date: Date
  currentMonth: Date
  tasks: Task[]
  onCreateTask: (date: Date) => void
}

export const CalendarCell = ({ date, currentMonth, tasks, onCreateTask }: CalendarCellProps) => {
  const isCurrentMonth = isSameMonth(date, currentMonth)
  const isCurrentDay = isToday(date)

  const dayTasks = tasks.filter(task => isSameDay(task.date, date))

  return (
    <div
      onDoubleClick={() => onCreateTask(date)}
      className={`calendar-cell`}
      style={{
        opacity: isCurrentMonth ? 1 : 0.5,
        backgroundColor: isCurrentDay ? '#f8fafc' : undefined,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4px' }}>
        <span
          className="date"
          style={{
            fontWeight: isCurrentDay ? 'bold' : 'normal',
            color: isCurrentDay ? 'white' : undefined,
            background: isCurrentDay ? '#3b82f6' : undefined,
            width: '24px',
            height: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%'
          }}
        >
          {date.getDate()}
        </span>
      </div>

      <div className="tasks" style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1, overflow: 'hidden' }}>
        {dayTasks.map(task => (
          <div
            key={task.id}
            className="task-item"
            style={{
               marginTop: 0,
               fontSize: '11px',
               padding: '2px 4px',
               background: '#3b82f6',
               color: 'white',
               marginBottom: 0
            }}
          >
            {task.title}
          </div>
        ))}
      </div>
    </div>
  )
}
