import './App.css';
import { useState, useEffect } from 'react';
import { logInfo, logError } from './logger';
import { recordCreated } from './monitoring';
import SpellForm from './components/SpellForm';
import {
	STATUS_IN_PROGRESS,
	STATUS_DONE,
	addSpell,
	completeSpell,
	deleteSpell,
	countCompletedSpells
} from './spellLogic';
import { saveTasks } from './storage';
import Button from './components/Button';
import IncidentPanel from './components/IncidentPanel';
import MonitoringPanel from './components/MonitoringPanel';

function loadTasks() {
	try {
		return JSON.parse(localStorage.getItem('tasks')) ?? [];
	} catch (error) {
		logError('Failed to load tasks', error);
		return [];
	}
}

const initialTasks = loadTasks();

function App() {
	const [tasks, setTasks] = useState(initialTasks);

	useEffect(() => {
		try {
			localStorage.setItem('tasks', JSON.stringify(tasks));
		} catch (error) {
			logError('Failed to save tasks', error);
		}
	}, [tasks]);

	function handleAdd(spell) {
		const updatedTasks = addSpell(tasks, spell);
		try {
			saveTasks(updatedTasks);
		} catch (error) {
			logError('Failed to save task', error);
			return false;
		}
		setTasks(updatedTasks);
		logInfo(`Task created: "${spell.title}"`);
		recordCreated();
		return true;
	}

	function handleComplete(id) {
		setTasks((prev) => completeSpell(prev, id));
	}

	function handleDelete(id) {
		const spell = tasks.find((t) => t.id === id);
		setTasks((prev) => deleteSpell(prev, id));
		logInfo(`Task deleted: "${spell?.title}"`);
	}

	return (
		<main>
			<>
				<h1>The Spellbook</h1>
				<div className="base">
					<section className="left sketchy">
						<h2>The Index</h2>
						<ul data-testid="index-list">
							{tasks.map((t) => (
								<li key={t.id}>
									<h4>{t.title}</h4>
								</li>
							))}
						</ul>
						<h3>Mastered Spells ({countCompletedSpells(tasks)})</h3>
						<ul className="spell-list" data-testid="mastered-list">
							{tasks
								.filter((t) => t.status === STATUS_DONE)
								.map((t) => (
									<li key={t.id}>
										<h4>
											<strong>{t.title}</strong>
										</h4>
										<p>{t.description}</p>
										<div className="btn-group">
											<Button variant="danger" onClick={() => handleDelete(t.id)}>
												Delete
											</Button>
										</div>
									</li>
								))}
						</ul>

						<h3>Spells in progress</h3>
						<ul className="spell-list" data-testid="in-progress-list">
							{tasks
								.filter((t) => t.status === STATUS_IN_PROGRESS)
								.map((t) => (
									<li key={t.id}>
										<h4>
											<strong>{t.title}</strong>
										</h4>
										<p>{t.description}</p>
										<div className="btn-group">
											<Button onClick={() => handleComplete(t.id)}>Master</Button>
											<Button onClick={() => handleDelete(t.id)}>Forget spell</Button>
										</div>
									</li>
								))}
						</ul>
					</section>

					<section className="right">
						<h2>The Current Page</h2>
						<h3>Add a new spell:</h3>
						<SpellForm onAdd={handleAdd} />
						<h3>Magical diagnostics</h3>
						<MonitoringPanel />
						<h3>Magical disturbances</h3>
						<IncidentPanel />
					</section>
				</div>
			</>
		</main>
	);
}

export default App;
