import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'

import { DatabaseModule } from './database/database.module'

import { USERS_REPOSITORY } from 'src/domain/repositories/tokens'
import { TypeormUserEntity } from './database/typeorm/entities/typeorm-user.entity'
import { TypeormUserRepository } from './database/typeorm/repositories/typeorm-user.repository'

import { UserMapper } from './database/typeorm/mappers/user.mapper'

const REPOSITORIES = [
  {
    provide: USERS_REPOSITORY,
    useClass: TypeormUserRepository
  }
]

@Module({
  imports: [DatabaseModule, TypeOrmModule.forFeature([TypeormUserEntity])],
  providers: [...REPOSITORIES, UserMapper],
  exports: [...REPOSITORIES]
})
export class InfraestructureModule {}
