import { describe, it, expect } from 'vitest';
import {
	STATUS_IN_PROGRESS,
	STATUS_DONE,
	addSpell,
	completeSpell,
	deleteSpell,
	countCompletedSpells
} from './spellLogic';

describe('spellLogic', () => {
	it('creates a spell with correct title, description and status', () => {
		const result = addSpell([], {
			title: 'Fireball',
			description: 'Twist fingers clockwise while pointing to create a ball of fire'
		});
		expect(result).toHaveLength(1);
		expect(result[0]).toMatchObject({
			title: 'Fireball',
			description: 'Twist fingers clockwise while pointing to create a ball of fire',
			status: STATUS_IN_PROGRESS
		});
		expect(result[0].id).toBeTruthy();
	});

	it('does not create a spell without a title', () => {
		expect(addSpell([], { title: '', description: 'No title' })).toHaveLength(0);
		expect(addSpell([], { title: '  ', description: 'Only spaces' })).toHaveLength(0);
	});

	it('Changes status of a spell to mastered', () => {
		const spells = [
			{ id: '1', title: 'Fireball', description: '', status: STATUS_IN_PROGRESS },
			{ id: '2', title: 'Teleport', description: '', status: STATUS_IN_PROGRESS },
			{ id: '3', title: 'Invisibility', description: '', status: STATUS_IN_PROGRESS }
		];
		const result = completeSpell(spells, '2');
		expect(result[0].status).toBe(STATUS_IN_PROGRESS);
		expect(result[1].status).toBe(STATUS_DONE);
		expect(result[2].status).toBe(STATUS_IN_PROGRESS);
	});

	it('Deletes the correct spell', () => {
		const spells = [
			{ id: '1', title: 'Fireball', description: '', status: STATUS_IN_PROGRESS },
			{ id: '2', title: 'Teleport', description: '', status: STATUS_IN_PROGRESS },
			{ id: '3', title: 'Invisibility', description: '', status: STATUS_IN_PROGRESS }
		];
		const result = deleteSpell(spells, '2');
		expect(result.map((spell) => spell.id)).toEqual(['1', '3']);
	});

	it('counts the number of mastered spells correctly', () => {
		const spells = [
			{ id: '1', title: 'Fireball', description: '', status: STATUS_DONE },
			{ id: '2', title: 'Teleport', description: '', status: STATUS_IN_PROGRESS },
			{ id: '3', title: 'Invisibility', description: '', status: STATUS_DONE }
		];
		expect(countCompletedSpells(spells)).toBe(2);
		expect(countCompletedSpells([])).toBe(0);
	});
});
