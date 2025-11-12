import { Entity, EntityMetadata } from '../../core/entities/entity'

export interface ExampleProps {
  name: string
  age: number
}

export class Example extends Entity<ExampleProps> {
  get name(): string {
    return this.props.name
  }

  get age(): number {
    return this.props.age
  }

  static create(props: ExampleProps & Partial<EntityMetadata>): Example {
    const example = new Example(props)

    return example
  }
}

const example = Example.create({
  name: 'Example',
  age: 123
  // id: new UniqueEntityID("aa"), // Exemplo: Passando um identificador já existente
})

console.log(example)
