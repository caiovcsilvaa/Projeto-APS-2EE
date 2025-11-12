import { Inject } from '@nestjs/common'

import { User, UserProps } from 'src/domain/entities/user.entity'

import { USERS_REPOSITORY } from 'src/domain/repositories/tokens'
import { UserRepository } from 'src/domain/repositories/user.repository'

export interface CreateUserUseCaseRequest {
  name: string
  email: string
  status: 'active' | 'inactive'
}

export interface CreateUserUseCaseResponse {
  user: User
}

export class CreateUserUseCase {
  constructor(
    @Inject(USERS_REPOSITORY)
    private usersRepository: UserRepository
  ) {}

  async execute({
    name,
    email,
    status
  }: CreateUserUseCaseRequest): Promise<CreateUserUseCaseResponse> {
    const user = User.create({
      name,
      email,
      status: status as UserProps['status']
    })

    await this.usersRepository.create(user)

    return {
      user
    }
  }
}
