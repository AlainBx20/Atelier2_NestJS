import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { VehiculeService } from './vehicule.service';

@ApiTags('vehicule')
@Controller('vehicule')
export class VehiculeController {
  constructor(private readonly vehiculeService: VehiculeService) {}

  @Get('operate')
  operate(): object {
    return this.vehiculeService.operate();
  }
}
