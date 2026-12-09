import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AdminJwtStrategy extends PassportStrategy(Strategy, 'admin-jwt') {
  constructor(private prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.ADMIN_JWT_ACCESS_SECRET || 'fallback',
      algorithms: ['HS256'],
    });
  }

  async validate(payload: { sub: string; role: string }) {
    if (payload.role !== 'ADMIN') throw new UnauthorizedException();
    const user = await this.prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user || user.role !== 'ADMIN' || user.status !== 'ACTIVE') {
      throw new UnauthorizedException();
    }
    return { id: user.id, role: user.role };
  }
}
