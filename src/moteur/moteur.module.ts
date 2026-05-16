import { Module } from '@nestjs/common';
import { MoteurController } from './moteur.controller';
import { MoteurService } from './moteur.service';
import { MoteurRepository } from './moteur.repository';

@Module({
  controllers: [MoteurController],
  providers: [MoteurService, MoteurRepository],
  exports: [MoteurService],
})
export class MoteurModule {}
