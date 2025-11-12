import { Injectable, Inject } from '@nestjs/common'

import { User } from 'src/domain/entities/user.entity'

import { UserRepository } from 'src/domain/repositories/user.repository'
import { USERS_REPOSITORY } from 'src/domain/repositories/tokens'

import { ResourceNotFound } from 'src/domain/errors/resource-not-found'
import { RESPONSE } from 'src/core/response/response.messages'

export interface EditUserUseCaseRequest {
  id: string
  name?: string
  email?: string
  status?: string
}

export interface EditUserUseCaseResponse {
  user: User
}

@Injectable()
export class EditUserUseCase {
  constructor(
    @Inject(USERS_REPOSITORY)
    private usersRepository: UserRepository
  ) {}

  async execute({
    id,
    name,
    email,
    status
  }: EditUserUseCaseRequest): Promise<EditUserUseCaseResponse> {
    const existingUser = await this.usersRepository.findById(id)

    if (!existingUser) {
      throw new ResourceNotFound(RESPONSE.USERS.NOT_FOUND)
    }

    if (name) existingUser.name = name
    if (email) existingUser.email = email
    if (status) existingUser.status = status as User['status']

    await this.usersRepository.save(existingUser)

    return {
      user: existingUser
    }
  }
}
