import {
  Controller,
  Post,
  Body,
  Put,
  Get,
  Param,
  Query,
  ParseUUIDPipe
} from '@nestjs/common'

import { ApiOperation, ApiQuery, ApiSecurity, ApiTags } from '@nestjs/swagger'

import { EditUserUseCase } from './use-cases/edit-user.use-case'
import { GetUserUseCase } from './use-cases/get-user.use-case'
import { CreateUserUseCase } from './use-cases/create-user.use-case'
import { FetchUsersUseCase } from './use-cases/fetch-users.use-case'

import { CreateUserDto } from './dtos/create-user.dto'
import { UpdateUserDto } from './dtos/update-user.dto'

import { PaginationFilterType } from 'src/core/types/filters.type'

import { ApiResponses } from 'src/core/response/response.decorator'
import { getResponseExamples } from 'src/core/response/response.examples'
import { RESPONSE } from 'src/core/response/response.messages'

import { UserPresenter } from './user.presenter'

@ApiTags('Users')
@ApiSecurity('Api-Key')
@Controller('users')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly editUserUseCase: EditUserUseCase,
    private readonly fetchUsersUseCase: FetchUsersUseCase,
    private readonly getUserUseCase: GetUserUseCase
  ) {}

  @ApiOperation({
    summary: 'Criar um novo usuário'
  })
  @ApiResponses(getResponseExamples('create-user'))
  @Post()
  async create(@Body() body: CreateUserDto) {
    const result = await this.createUserUseCase.execute(body)

    return {
      message: RESPONSE.USERS.CREATED_SUCCESSFULLY,
      data: {
        user: UserPresenter.toHTTP(result.user)
      }
    }
  }

  @ApiOperation({
    summary: 'Editar um usuário existente'
  })
  @ApiResponses(getResponseExamples('edit-user'))
  @Put(':id')
  async edit(
    @Body() body: UpdateUserDto,
    @Param('id', ParseUUIDPipe) id: string
  ) {
    const result = await this.editUserUseCase.execute({
      id,
      ...body
    })

    return {
      message: RESPONSE.USERS.UPDATED_SUCCESSFULLY,
      data: {
        user: UserPresenter.toHTTP(result.user)
      }
    }
  }

  @ApiOperation({
    summary: 'Buscar uma usuário específico'
  })
  @ApiResponses(getResponseExamples('get-user'))
  @Get(':id')
  async get(@Param('id', ParseUUIDPipe) id: string) {
    const result = await this.getUserUseCase.execute({
      id
    })

    return {
      message: RESPONSE.USERS.FETCHED_SUCCESSFULLY,
      data: {
        user: UserPresenter.toHTTP(result.user)
      }
    }
  }

  @ApiOperation({
    summary: 'Buscar todas os usuários'
  })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'offset', required: false })
  @ApiResponses(getResponseExamples('fetch-users'))
  @Get()
  async fetch(@Query() query: PaginationFilterType) {
    const result = await this.fetchUsersUseCase.execute({
      query
    })

    return {
      message: RESPONSE.USERS.FETCHED_SUCCESSFULLY,
      data: {
        users: result.users.map(UserPresenter.toHTTP)
      }
    }
  }
}
