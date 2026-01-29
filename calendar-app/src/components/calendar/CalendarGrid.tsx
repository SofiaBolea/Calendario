import { CalendarCell } from './CalendarCell'


export const CalendarGrid = ({ days, onCreateTask }: any) => (
	<div className="calendar-grid">
		{days.map((day: Date) => (
			<CalendarCell key={day.toISOString()} date={day} onCreateTask={onCreateTask} />
		))}
	</div>
)