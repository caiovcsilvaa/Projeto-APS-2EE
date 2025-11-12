import { Inject } from '@nestjs/common'

import { User } from 'src/domain/entities/user.entity'

import { USERS_REPOSITORY } from 'src/domain/repositories/tokens'
import { UserRepository } from 'src/domain/repositories/user.repository'

export type FetchShipmentsUseCaseRequest = {
  query: { limit?: number; offset?: number }
}

export interface FetchUsersUseCaseResponse {
  users: User[]
}

export class FetchUsersUseCase {
  constructor(
    @Inject(USERS_REPOSITORY)
    private usersRepository: UserRepository
  ) {}

  async execute({
    query
  }: FetchShipmentsUseCaseRequest): Promise<FetchUsersUseCaseResponse> {
    const users = await this.usersRepository.findMany(query)

    return {
      users
    }
  }
}
