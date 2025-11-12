import { Repository } from '../../core/repositories/repository'

import { Example } from '../entities/example.entity'

export interface ExampleRepository extends Repository<Example> {
  findByName(name: string): Promise<Example | null>
}
