import { Module } from '@nestjs/common';
import { GenerateurController } from './generateur.controller';
import { GenerateurService } from './generateur.service';
import { GenerateurRepository } from './generateur.repository';
import { MoteurModule } from '../moteur/moteur.module';

@Module({
  imports: [MoteurModule],
  controllers: [GenerateurController],
  providers: [GenerateurService, GenerateurRepository],
  exports: [GenerateurService],
})
export class GenerateurModule {}
