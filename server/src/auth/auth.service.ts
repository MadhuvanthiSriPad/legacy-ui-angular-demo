import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  login(identifier?: string, password?: string) {
    const normalizedIdentifier = (identifier ?? '').trim().toLowerCase();
    const normalizedPassword = password ?? '';

    if (
      normalizedIdentifier !== 'demo@legacy-ui-angular-demo.local' ||
      normalizedPassword !== 'demo123'
    ) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      accessToken: 'demo-access-token',
      user: {
        id: 'demo-user',
        email: normalizedIdentifier,
        role: 'admin'
      }
    };
  }
}
