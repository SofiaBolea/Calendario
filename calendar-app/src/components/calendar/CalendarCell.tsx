export const CalendarCell = ({ date, onCreateTask }: any) => (
	<div
		onDoubleClick={() => onCreateTask(date)}
		className="calendar-cell"
	>
		<span className="date">{date.getDate()}</span>
	</div>
)