import { Inject } from '@nestjs/common'

import { User } from 'src/domain/entities/user.entity'

import { UserRepository } from 'src/domain/repositories/user.repository'
import { USERS_REPOSITORY } from 'src/domain/repositories/tokens'

import { ResourceNotFound } from 'src/domain/errors/resource-not-found'
import { RESPONSE } from 'src/core/response/response.messages'

export interface GetUserUseCaseRequest {
  id: string
}

export interface GetUserUseCaseResponse {
  user: User
}

export class GetUserUseCase {
  constructor(
    @Inject(USERS_REPOSITORY)
    private usersRepository: UserRepository
  ) {}

  async execute({
    id
  }: GetUserUseCaseRequest): Promise<GetUserUseCaseResponse> {
    const user = await this.usersRepository.findById(id)

    if (!user) {
      throw new ResourceNotFound(RESPONSE.USERS.NOT_FOUND)
    }

    return {
      user
    }
  }
}
