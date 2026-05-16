import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GenerateurService } from './generateur.service';

@ApiTags('generateur')
@Controller('generateur')
export class GenerateurController {
  constructor(private readonly generateurService: GenerateurService) {}

  @Get('power')
  generatePower(): string {
    return this.generateurService.generatePower();
  }
}
