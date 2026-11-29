const STORAGE_KEY = 'monitoring';
const listeners = new Set();

let stats = loadStats();

function loadStats() {
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? { created: 0, errors: 0 };
	} catch {
		return { created: 0, errors: 0 };
	}
}
function updateStats(changes) {
	stats = { ...stats, ...changes };
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
	} catch (error) {
		console.error('Failed to save monitoring data', error);
	}
	listeners.forEach((listener) => listener());
}

export function recordCreated() {
	updateStats({ created: stats.created + 1 });
}

export function recordError() {
	updateStats({ errors: stats.errors + 1 });
}

export function getStats() {
	return stats;
}
export function subscribe(listener) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}
