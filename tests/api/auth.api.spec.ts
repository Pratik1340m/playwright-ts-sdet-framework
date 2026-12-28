import { test, expect } from '../../src/fixtures/testFixtures';

test.describe('Authentication REST API (JWT)', { tag: '@api' }, () => {
  test(
    'authenticates with valid credentials and accesses protected /auth/me endpoint',
    { tag: '@smoke' },
    async ({ authApi }) => {
      // Fetch an active test user dynamically so tests stay resilient to seed data changes
      const usersResponse = await authApi.getSampleUser();
      expect(usersResponse.status()).toBe(200);
      const { users } = await usersResponse.json();
      const sampleUser = users[0];

      const loginResponse = await authApi.login({
        username: sampleUser.username,
        password: sampleUser.password,
        expiresInMins: 30,
      });
      expect(loginResponse.status()).toBe(200);

      const authBody = await loginResponse.json();
      expect(authBody.accessToken).toBeTruthy();
      expect(authBody.username).toBe(sampleUser.username);

      const profileResponse = await authApi.getAuthenticatedUser(authBody.accessToken);
      expect(profileResponse.status()).toBe(200);

      const profile = await profileResponse.json();
      expect(profile.id).toBe(sampleUser.id);
      expect(profile.username).toBe(sampleUser.username);
    },
  );

  test(
    'returns 400 when logging in with invalid credentials',
    { tag: '@regression' },
    async ({ authApi }) => {
      const response = await authApi.login({
        username: 'invalid_user_xyz',
        password: 'wrong_password',
      });
      expect(response.status()).toBe(400);

      const body = await response.json();
      expect(body.message).toBeTruthy();
    },
  );

  test(
    'returns 401 when accessing /auth/me without a Bearer token',
    { tag: '@regression' },
    async ({ authApi }) => {
      const response = await authApi.getAuthenticatedUser();
      expect(response.status()).toBe(401);
    },
  );
});
