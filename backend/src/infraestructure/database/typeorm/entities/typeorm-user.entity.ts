import { Column, Entity } from 'typeorm'

import { TypeormEntity } from './typeorm.entity'

@Entity('users')
export class TypeormUserEntity extends TypeormEntity {
  @Column()
  name: string

  @Column({ unique: true })
  email: string

  @Column({ enum: ['active', 'inactive'], default: 'active' })
  status: 'active' | 'inactive'
}
