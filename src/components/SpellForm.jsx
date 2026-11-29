import { useState } from 'react';
import './SpellForm.css';
import Button from './Button';

function SpellForm({ onAdd }) {
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');

	function handleSubmit(e) {
		e.preventDefault();

		if (!title.trim()) return;
		onAdd({ title: title.trim(), description: description.trim() });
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

			<Button type="submit">Learn</Button>
		</form>
	);
}

export default SpellForm;
