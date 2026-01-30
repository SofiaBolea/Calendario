import { format } from 'date-fns'

interface CalendarHeaderProps {
  currentMonth: Date
  onNext: () => void
  onPrev: () => void
}

export const CalendarHeader = ({ currentMonth, onNext, onPrev }: CalendarHeaderProps) => (
	<div className="calendar-header">
		<button onClick={onPrev} className="btn">◀</button>
		<h2 className="calendar-title">
			{format(currentMonth, 'MMMM yyyy')}
		</h2>
		<button onClick={onNext} className="btn">▶</button>
	</div>
)
