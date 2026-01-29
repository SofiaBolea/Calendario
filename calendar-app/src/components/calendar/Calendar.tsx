import { useState } from 'react'
import { useCalendar } from '../../hooks/useCalendar'
import { CalendarHeader } from './CalendarHeader'
import { CalendarGrid } from './CalendarGrid'
import { TaskModal } from '../tasks/TaskModal'
import { TaskForm } from '../tasks/TaskForm'


export const Calendar = () => {
const { currentMonth, days, nextMonth, prevMonth } = useCalendar()
const [selectedDate, setSelectedDate] = useState<Date | null>(null)


	return (
		<div className="card">
			<CalendarHeader currentMonth={currentMonth} onNext={nextMonth} onPrev={prevMonth} />
			<CalendarGrid days={days} onCreateTask={setSelectedDate} />

			<TaskModal open={!!selectedDate} onClose={() => setSelectedDate(null)}>
				<TaskForm date={selectedDate} />
			</TaskModal>
		</div>
	)
}