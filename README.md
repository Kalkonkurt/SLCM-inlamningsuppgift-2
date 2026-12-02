# The Spellbook

This project is a part of the Software Life Cycle Management course focusing on testing both with Vitest for unit tests and Playwright for e2e tests with logging and monitoring.

This application is a small task manager where the user creates spells instead of tasks. The term mastered is the same as completed, and spells in progress (called brewing) are the same as ongoing tasks. For logging the spells I created a section called Magical diagnostics which shows the number of spells created and errors that have occurred. For monitoring I have a section called Magical disturbances, which has a status indicator with a button that activates a simulated save error.

Every new spell learned is a spell in progress until you click the button that you want to master it. You can also choose to forget that spell. The site has an index of all spells, all mastered spells and the spells you have in progress.

## How to start this application

1. Clone the repository

```
   git clone https://github.com/Kalkonkurt/SLCM-inlamningsuppgift-2.git
   cd SLCM-inlamningsuppgift-2
```

2. Install dependencies

```
   npm install
```

3. Start the dev server

```
   npm run dev
```

4. Open the app at: http://localhost:5173

### Other commands:

- `npm run build` - builds the production version into dist
- `npm run preview` - serves the build version locally
- `npm run lint` - runs ESLint

## How to run the tests

### Unit tests (Vitest)

Command: `npm test`
Runs the tests for spell logic in src/spellLogic.test.js. The result is shown in the terminal.

### End-to-end tests (Playwright)

If it is the first time
Command: `npx playwright install`
then: `npm run test:e2e`

Playwright starts the dev server and opens a browser itself. You do not need to run `npm run dev` first. A report is created in playwright-report/.
Command to open report: `npx playwright show-report`

## Results from automated tests

### Unit tests

1. Creates a spell - a spell gets the correct title, description and status
2. Missing title - a spell cannot be created without a title or a title with only blank spaces.
3. Master a spell - the status changes from in progress to mastered with a button click.
4. Delete a spell - the correct spell is removed with the same id.
5. Count mastered spells - the number of mastered spells is calculated correctly.

![Vitest results](docs/screenshots/vitest.png)

All five tests passed.

### End-to-end tests

1. Create a spell - fill in the name of the spell and description, then click on "Learn" button, and the spell appears in the list.
2. Master a spell - create a spell, click on the "Master" button, and the status shows mastered.
3. Delete a spell - Create a spell, click the "Forget spell" button it disappears from the list.

![Playwright test report](docs/screenshots/playwright-test.png)

All three tests passed.

The tests runs without manual steps and run automatically with every pull request to main and with every push to main on GitHub. Playwright starts a dev server by itself and drives a chromium browser before every test. Each e2e test checks more than one thing, for example when a spell is mastered I both check that it appears in the mastered list and has disappeared in the in progress list.

The Vitest tests are run manually with the command "npm test", if a test fails it does not affect the application, it is only reported in the terminal, and Vitest continues with the other tests.

## Logging and monitoring

### Logging

Logging is implemented in `src/logger.js`. Every log line has a level, a timestamp and a message, and is written to the browser console. Open it with (F12):

![Logging in the console](docs/screenshots/logging.png)

example:

```
[INFO] 10:30:15 - Task created: "Fireball"
[INFO] 10:32:10 - Task deleted: "Fireball"
[ERROR] 10:35:20 - Failed to save task
```

- A spell is created - `[INFO] Task created: "<title>"`
- A spell is deleted - `[INFO] Task deleted: "<title>"`
- The incident simulation is switched on or off - `[INFO] Incident simulation activated / deactivated`
- A save or load fails - `[ERROR] Failed to save task, Failed to save tasks, Failed to load tasks`

### Monitoring

The Magical diagnostics section in the application shows two numbers kept in `src/monitoring.js`.

- **Spells created:** which increases when every spell is successfully saved.
- **Errors:** which increases every time an error is logged. `logError` calls that counter so no error is missed.

The numbers are saved in localStorage, so they stay after a page refresh, the panel updates immediately after a number has changed.

![Monitoring panel in normal mode](docs/screenshots/monitoring-normal.png)

## Incident report, failure to save new spells

When clicking 'simulate save error' in the Magical diagnostics section, it makes every attempt to save a new spell fail with a simulated storage failure. It imitates a real storage problem if the localStorage is full or being blocked. The status changes from Normal to Save error active. I then try to create a spell.

![Incident active](docs/screenshots/incident-active.png)

You can detect it by noticing that the spell does not appear in the list and the form shows "The spell could not be saved. Please try again." The console will show: `[ERROR] <time> - Failed to save task` and the errors counter in the monitoring section will increase by one while spells created will stay the same. Only new spells are affected by this, mastering and deleting spells still work and no data was lost. The application saves first and only adds a spell to the list if the saving succeeds so that the list and the stored data stay consistent.

In the simulation the saveTasks() throws an error while the incident switch is on. In a real system the cause could be a full localStorage (around 5 MB), storage blocked by the browser (for example private mode), or corrupted data.

To fix it, find the cause from the error log, then free up storage or change the browser settings if you are in private or incognito mode. Another cause could be the browser blocking site data, in which case the user has to allow it for the page. An improvement could be to store data that could not be saved or to move the storage to a backend with a database. An alert could be added when the error counter changes, to make the problem easier to discover the problem without watching the panel.

To recover from the simulated storage failure click on restore normal mode, the status will then return to Normal and incident simulation deactivated will be logged. Then try to create a spell again and it will be saved and appear in the list. The spells created will increase which will confirm that the problem is solved.

![Incident restored](docs/screenshots/incident-restored.png)
