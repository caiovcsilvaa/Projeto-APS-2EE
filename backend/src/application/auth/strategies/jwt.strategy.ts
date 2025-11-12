import { ConfigService } from '@nestjs/config'
import { Injectable, UnauthorizedException } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'

import { ExtractJwt, Strategy } from 'passport-jwt'

import { AuthorizeUseCase } from '../use-cases/authorize.use-case'

import { RESPONSE } from 'src/core/response/response.messages'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    private readonly authorizeUseCase: AuthorizeUseCase
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') as string
    })
  }

  async validate(payload: any): Promise<any> {
    const { valid, data } = await this.authorizeUseCase.execute({
      payload
    })

    if (!valid) {
      throw new UnauthorizedException(RESPONSE.AUTH.INVALID_TOKEN)
    }

    return data
  }
}
