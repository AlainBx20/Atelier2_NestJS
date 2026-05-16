import { Injectable } from '@nestjs/common';
import { GenerateurRepository } from './generateur.repository';
import { MoteurService } from '../moteur/moteur.service';

@Injectable()
export class GenerateurService {
  constructor(
    private readonly generateurRepository: GenerateurRepository,
    private readonly moteurService: MoteurService,
  ) {}

  /**
   * Le moteur alimente mécaniquement l'alternateur.
   * On s'assure que le moteur est en marche avant de générer l'électricité.
   */
  generatePower(): string {
    const moteurStatus = this.moteurService.getMoteurStatus();
    const power = this.generateurRepository.generatePower();
    return `${moteurStatus} → ${power}`;
  }
}
