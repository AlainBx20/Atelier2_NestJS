import { Injectable } from '@nestjs/common';
import { VehiculeRepository } from './vehicule.repository';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareService } from '../phare/phare.service';
import { AudioService } from '../audio/audio.service';

@Injectable()
export class VehiculeService {
  constructor(
    private readonly vehiculeRepository: VehiculeRepository,
    private readonly moteurService: MoteurService,
    private readonly generateurService: GenerateurService,
    private readonly phareService: PhareService,
    private readonly audioService: AudioService,
  ) {}

  /**
   * Orchestration complète du véhicule :
   * 1. Le moteur démarre.
   * 2. L'alternateur, entraîné par le moteur, génère l'électricité.
   * 3. Les phares s'allument grâce à l'électricité du générateur.
   * 4. Le système audio fonctionne grâce à l'électricité du générateur.
   */
  operate(): object {
    return {
      moteur: this.moteurService.startMoteur(),
      generateur: this.generateurService.generatePower(),
      phare: this.phareService.turnOnPhare(),
      audio: this.audioService.playMusic(),
      vehicule: this.vehiculeRepository.operate(),
    };
  }
}
