import { test } from '../../src/fixtures/testFixtures';
import { USERS } from '../../src/data/testData';

test.describe('Authentication', () => {
  test(
    'logs in successfully with standard user credentials',
    { tag: ['@smoke', '@ui'] },
    async ({ loginPage, inventoryPage }) => {
      await loginPage.goto();
      await loginPage.login(USERS.standard.username, USERS.standard.password);
      await inventoryPage.expectLoaded();
    },
  );

  test(
    'displays error banner for locked-out user',
    { tag: ['@regression', '@ui'] },
    async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);
      await loginPage.expectErrorMessage('Sorry, this user has been locked out.');
    },
  );

  test(
    'rejects invalid password with clear error message',
    { tag: ['@regression', '@ui'] },
    async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(USERS.invalid.username, USERS.invalid.password);
      await loginPage.expectErrorMessage('Username and password do not match');
    },
  );

  test(
    'validates required username field on empty submission',
    { tag: ['@regression', '@ui'] },
    async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login('', USERS.standard.password);
      await loginPage.expectErrorMessage('Username is required');
    },
  );
});
