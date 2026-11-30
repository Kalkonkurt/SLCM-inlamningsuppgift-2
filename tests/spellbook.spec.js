// @ts-check
import { test, expect } from '@playwright/test';
/**
 * @param {import('@playwright/test').Page} page
 * @param {string} title
 * @param {string} description
 */
async function createSpell(page, title, description) {
	await page.getByLabel('Name of the spell').fill(title);
	await page.getByLabel('Description').fill(description);
	await page.getByRole('button', { name: 'Learn' }).click();
}

test.beforeEach(async ({ page }) => {
	await page.goto('/');
});

test('creates a spell and show it in the list', async ({ page }) => {
	await createSpell(page, 'Fireball', 'Twist fingers clockwise while pointing to create a ball of fire');

	const inProgress = page.getByTestId('in-progress-list');
	await expect(inProgress.getByRole('heading', { name: 'Fireball' })).toBeVisible();
	await expect(
		inProgress.getByText('Twist fingers clockwise while pointing to create a ball of fire')
	).toBeVisible();
	await expect(page.getByTestId('index-list')).toContainText('Fireball');
});

test('marks a spell as mastered', async ({ page }) => {
	await createSpell(
		page,
		'Teleport',
		'Draw a teleportation circle, hold an enchanted crystal, and chant the travel incantation.'
	);
	const inProgress = page.getByTestId('in-progress-list');
	const mastered = page.getByTestId('mastered-list');

	await inProgress.getByRole('button', { name: 'Master' }).click();

	await expect(mastered.getByRole('heading', { name: 'Teleport' })).toBeVisible();
	await expect(inProgress.getByRole('heading', { name: 'Teleport' })).toHaveCount(0);
	await expect(page.getByRole('heading', { name: 'Mastered Spells (1)' })).toBeVisible();
});

test('deletes a spell', async ({ page }) => {
	await createSpell(
		page,
		'Invisibility',
		'Whisper the invisibility incantation while cloaking yourself in enchanted mist'
	);

	const inProgress = page.getByTestId('in-progress-list');
	await expect(inProgress.getByRole('heading', { name: 'Invisibility' })).toBeVisible();

	await inProgress.getByRole('button', { name: 'Forget spell' }).click();

	await expect(page.getByRole('heading', { name: 'Invisibility' })).toHaveCount(0);
});
