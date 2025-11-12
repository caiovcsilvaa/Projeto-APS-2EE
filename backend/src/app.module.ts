import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { CacheModule } from '@nestjs/cache-manager'

import { DatabaseModule } from './infraestructure/database/database.module'

import { UserModule } from './application/user/user.module'
import { AuthModule } from './application/auth/auth.module'
import { NotificationModule } from './application/notification/notification.module'

@Module({
  imports: [
    CacheModule.register({
      isGlobal: true
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    UserModule,
    AuthModule,
    NotificationModule
  ]
})
export class AppModule {}
