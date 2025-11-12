import { Module } from '@nestjs/common'

import { SendEmailUseCase } from './use-cases/send-email.use-case'

@Module({
  providers: [SendEmailUseCase],
  exports: [SendEmailUseCase]
})
export class NotificationModule {}
