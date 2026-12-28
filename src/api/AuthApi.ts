import { APIRequestContext, APIResponse } from '@playwright/test';

export interface LoginPayload {
  username: string;
  password: string;
  expiresInMins?: number;
}

export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}

  getSampleUser(): Promise<APIResponse> {
    return this.request.get('/users?limit=1');
  }

  login(payload: LoginPayload): Promise<APIResponse> {
    return this.request.post('/auth/login', { data: payload });
  }

  getAuthenticatedUser(accessToken?: string): Promise<APIResponse> {
    const headers: Record<string, string> = {};
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }
    return this.request.get('/auth/me', { headers });
  }
}
