import { Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { MoteurService } from './moteur.service';

@ApiTags('moteur')
@Controller('moteur')
export class MoteurController {
  constructor(private readonly moteurService: MoteurService) {}

  @Post('start')
  start(): string {
    return this.moteurService.startMoteur();
  }

  @Get('status')
  getStatus(): string {
    return this.moteurService.getMoteurStatus();
  }
}
