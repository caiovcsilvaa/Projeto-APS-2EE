import { Inject } from '@nestjs/common'

import { USERS_REPOSITORY } from 'src/domain/repositories/tokens'
import { UserRepository } from 'src/domain/repositories/user.repository'

import { UserStatus } from 'src/domain/entities/user.entity'

export type AuthorizeUseCaseRequest = {
  payload: any
}

export type AuthorizeUseCaseResponse = {
  valid: boolean
  data?: any
}

export class AuthorizeUseCase {
  constructor(
    @Inject(USERS_REPOSITORY)
    private readonly usersRepository: UserRepository
  ) {}

  async execute({
    payload
  }: AuthorizeUseCaseRequest): Promise<AuthorizeUseCaseResponse> {
    try {
      const user = await this.usersRepository.findById(payload?.id)

      if (user && user.status == UserStatus.Active) {
        return {
          valid: true,
          data: user
        }
      }

      return {
        valid: false
      }
    } catch {
      return {
        valid: false
      }
    }
  }
}
