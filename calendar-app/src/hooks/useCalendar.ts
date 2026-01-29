import { addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns'
import { useState } from 'react'


export const useCalendar = () => {
const [currentDate, setCurrentDate] = useState(new Date())


const start = startOfMonth(currentDate)
const end = endOfMonth(currentDate)


return {
currentMonth: currentDate,
days: eachDayOfInterval({ start, end }),
nextMonth: () => setCurrentDate(addMonths(currentDate, 1)),
prevMonth: () => setCurrentDate(subMonths(currentDate, 1)),
}
}