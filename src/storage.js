let saveErrorActive = false;

export function setSaveError(active) {
	saveErrorActive = active;
}

export function saveTasks(tasks) {
	if (saveErrorActive) {
		throw new Error('Simulated storage failiure');
	}
	localStorage.setItem('tasks', JSON.stringify(tasks));
}
