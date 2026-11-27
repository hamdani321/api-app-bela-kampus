import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import { PortalService } from './portal.service.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import type { UserTokenPayload } from '../models/users.model.js';
import type { RegistrasiPortalRequest } from '../models/portal.model.js';
import { CreatePortalDto } from './dto/create-portal.dto.js';
import { RegistrasiPortalDto } from './dto/registrasi-portal.dto.js';

@Controller('/api/portal')
@UseGuards(JwtAuthGuard)
export class PortalController {
  constructor(private readonly portalService: PortalService) {}

  @Get()
  async findAll() {
    return this.portalService.portal();
  }

  @Post()
  create(@Body() request: CreatePortalDto) {
    return this.portalService.createPortal(request);
  }

  @Post('/register')
  registerPortal(
    @Body() data: RegistrasiPortalDto,
    // @Body() data: RegistrasiPortalRequest,
    @CurrentUser() user: UserTokenPayload,
  ) {
    return this.portalService.register(user, data);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/active')
  async getActivePortal(@CurrentUser() user: UserTokenPayload) {
    return this.portalService.getActivePortal(user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/data-form/:portalId')
  getDataFormRegistrasi(@Param('portalId') portalId: string) {
    return this.portalService.getDataFormRegistrasi(portalId);
  }

  @Get('/:id')
  async getDetailPortal(@Param('id') id: string) {
    return this.portalService.getDetailPortal(id);
  }
}
