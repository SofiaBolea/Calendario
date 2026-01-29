import type { Task } from '../models/Task'


export const getTasks = async (): Promise<Task[]> => {
	// For local/dev use we fetch the simulated JSON file from `public/data/tasks.json`.
	// Change back to your API endpoint when integrating with a backend.
	return fetch('/data/tasks.json').then(r => r.json())
}


export const createTask = async (task: Task) => {
return fetch('/api/tasks', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(task)
})
}