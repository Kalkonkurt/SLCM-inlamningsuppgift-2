import { recordError } from './monitoring';

function timestamp() {
	return new Date().toLocaleTimeString('sv-SE');
}

export function logInfo(message) {
	console.info(`[INFO] ${timestamp()} - ${message}`);
}

export function logError(message, error) {
	console.error(`[ERROR] ${timestamp()} - ${message}`, error ?? '');
	recordError();
}
