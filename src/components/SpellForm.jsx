import { useState } from 'react';
import './SpellForm.css';
import Button from './Button';

function SpellForm({ onAdd }) {
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [saveFailed, setSaveFailed] = useState(false);

	function handleSubmit(e) {
		e.preventDefault();

		if (!title.trim()) return;
		const saved = onAdd({ title: title.trim(), description: description.trim() });
		setSaveFailed(!saved);
		if (!saved) return;
		setTitle('');
		setTitle('');
		setDescription('');
	}

	return (
		<form className="formWrapper" onSubmit={handleSubmit}>
			<label>
				<strong>Name of the spell</strong>
				<input
					id="spell-title"
					name="title"
					required
					type="text"
					value={title}
					onChange={(e) => setTitle(e.target.value)}
				/>
			</label>
			<label>
				<strong>Description</strong>
				<textarea
					id="spell-description"
					name="description"
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					placeholder="Describe the spell..."
				/>
			</label>
			{saveFailed && <p role="alert">The spell could not be saved. Please try again.</p>}
			<Button type="submit">Learn</Button>
		</form>
	);
}

export default SpellForm;
