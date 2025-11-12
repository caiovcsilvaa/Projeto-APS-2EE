import { Entity, EntityMetadata } from '../../core/entities/entity'

export enum UserStatus {
  Active = 'active',
  Inactive = 'inactive'
}

export interface UserProps {
  name: string
  email: string
  status: UserStatus
}

export class User extends Entity<UserProps> {
  get name(): string {
    return this.props.name
  }

  set name(name: string) {
    this.props.name = name
  }

  get email(): string {
    return this.props.email
  }

  set email(email: string) {
    this.props.email = email
  }

  get status(): UserStatus {
    return this.props.status
  }

  set status(status: UserStatus) {
    this.props.status = status
  }

  static create(props: UserProps & Partial<EntityMetadata>): User {
    const user = new User(props)

    return user
  }
}
