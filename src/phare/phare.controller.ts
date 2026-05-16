import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PhareService } from './phare.service';

@ApiTags('phare')
@Controller('phare')
export class PhareController {
  constructor(private readonly phareService: PhareService) {}

  @Get('on')
  turnOn(): string {
    return this.phareService.turnOnPhare();
  }
}
