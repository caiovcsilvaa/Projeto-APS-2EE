import { Injectable } from '@nestjs/common'

import { EntityMetadata } from 'src/core/entities/entity'
import { User, UserProps, UserStatus } from 'src/domain/entities/user.entity'

import { TypeormUserRepository } from 'src/infraestructure/database/typeorm/repositories/typeorm-user.repository'

type MakeUserProps = Partial<UserProps & EntityMetadata>

// A factory de domínio permanece a mesma
export function makeUser(override: MakeUserProps = {}) {
  const user = User.create({
    name: 'Usuário Teste',
    email: 'usuario@exemplo.com',
    status: UserStatus.Active,
    ...override
  })

  return user
}

@Injectable()
export class UserFactory {
  constructor(private readonly userRepository: TypeormUserRepository) {}

  async makeTypeormUser(data: MakeUserProps = {}): Promise<User> {
    const user = makeUser(data)

    await this.userRepository.create(user)

    return user
  }
}
