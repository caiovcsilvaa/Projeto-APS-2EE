import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'

import { InfraestructureModule } from 'src/infraestructure/infraestructure.module'
import { PassportModule } from '@nestjs/passport'
import { JwtModule } from '@nestjs/jwt'
import { NotificationModule } from '../notification/notification.module'

import { JwtStrategy } from './strategies/jwt.strategy'
import { AuthStrategy } from './strategies/auth.strategy'

import { AuthController } from './auth.controller'

import { AuthorizeUseCase } from './use-cases/authorize.use-case'
import { SendMagicLinkUseCase } from './use-cases/send-magic-link.use-case'
import { GenerateTokenFromOtpUseCase } from './use-cases/generate-token-from-otp.use-case'
import { SendOtpUseCase } from './use-cases/send-otp.use-case'

@Module({
  imports: [
    InfraestructureModule,
    PassportModule,
    NotificationModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          secret: configService.get<string>('JWT_SECRET'),
          signOptions: {
            expiresIn: configService.get<string>('JWT_EXPIRATION')
          }
        }
      }
    })
  ],
  controllers: [AuthController],
  providers: [
    GenerateTokenFromOtpUseCase,
    SendOtpUseCase,
    SendMagicLinkUseCase,
    AuthorizeUseCase,
    JwtStrategy,
    AuthStrategy
  ]
})
export class AuthModule {}
