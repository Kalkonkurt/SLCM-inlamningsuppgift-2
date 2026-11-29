import { useSyncExternalStore } from 'react';
import { subscribe, getStats } from '../monitoring';

function MonitoringPanel() {
	const stats = useSyncExternalStore(subscribe, getStats);

	return (
		<ul>
			<li data-testid="created-count">Spells created: {stats.created}</li>
			<li data-testid="error-count">Errors: {stats.errors}</li>
		</ul>
	);
}

export default MonitoringPanel;
