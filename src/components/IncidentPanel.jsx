import { useState } from 'react';
import { setSaveError } from '../storage';
import { logInfo } from '../logger';
import Button from './Button';
function IncidentPanel() {
	const [active, setActive] = useState(false);

	function toggleIncident() {
		const next = !active;
		setSaveError(next);
		setActive(next);
		logInfo(next ? 'Incident simulation activated' : 'Incident simulation deactivated');
	}
	return (
		<>
			<p data-testid="incident-status">Status: {active ? 'Save error active' : 'Normal'}</p>
			<Button variant={active ? 'primary' : 'danger'} onClick={toggleIncident}>
				{active ? 'Restore normal mode' : 'Simulate save error'}
			</Button>
		</>
	);
}

export default IncidentPanel;
